import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./SegmentDetailsPage.css";

interface SegmentCondition {
    field: string;
    operator: string;
    value: unknown;
}

interface Segment {
    segmentId: string;
    name: string;
    description?: string;
    status?: string;
    customerCount?: number;
    conditions?: SegmentCondition[];
    customers?: Array<{
        customerId: string;
        name: string;
    }>;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export default function SegmentDetailsPage() {
    const { segmentId } = useParams();
    const navigate = useNavigate();

    const segmentQuery = useQuery({
        queryKey: ["segment", segmentId],
        enabled: Boolean(segmentId),
        queryFn: async (): Promise<Segment> => {
            const response = await apiClient.get<
                ApiResponse<{
                    segment: {
                        id: string;
                        name: string;
                        description?: string;
                        enabled?: boolean;
                    };
                    totalCustomers: number;
                    customers: Array<{
                        customer: {
                            customer_id: string;
                            personal_details: {
                                first_name: string;
                                middle_name: string;
                                last_name: string;
                            };
                        };
                    }>;
                }>
            >(`/segments/${segmentId}`);

            const payload = response.data.data;

            return {
                segmentId: payload.segment.id,
                name: payload.segment.name,
                description: payload.segment.description,
                status: payload.segment.enabled === false ? "inactive" : "active",
                customerCount: payload.totalCustomers,
                conditions: [],
                customers: payload.customers.map((item) => ({
                    customerId: item.customer.customer_id,
                    name: [
                        item.customer.personal_details.first_name,
                        item.customer.personal_details.middle_name,
                        item.customer.personal_details.last_name,
                    ]
                        .filter(Boolean)
                        .join(" "),
                })),
            };
        },
    });

    if (segmentQuery.isLoading) {
        return <LoadingState message="Loading segment details..." />;
    }

    if (segmentQuery.isError) {
        return (
            <ErrorState
                title="Unable to load segment"
                message="Segment details could not be retrieved."
                onRetry={() => segmentQuery.refetch()}
            />
        );
    }

    const segment = segmentQuery.data;

    if (!segment) {
        return (
            <EmptyState
                title="Segment not found"
                message="The requested segment does not exist."
            />
        );
    }

    return (
        <div className="segment-details-page">
            <PageHeader
                title={segment.name}
                description={segment.description ?? "Segment details"}
                actions={
                    <button
                        type="button"
                        className="segment-back-button"
                        onClick={() => navigate("/segments")}
                    >
                        <ArrowLeft size={16} />
                        Back to Segments
                    </button>
                }
            />

            <section className="segment-details-card">
                <div className="segment-details-summary">
                    <div>
                        <span>Segment ID</span>
                        <strong>{segment.segmentId}</strong>
                    </div>

                    <div>
                        <span>Customers</span>
                        <strong>{(segment.customerCount ?? 0).toLocaleString()}</strong>
                    </div>

                    <div>
                        <span>Status</span>
                        <StatusBadge status={segment.status ?? "active"} />
                    </div>
                </div>
            </section>

            <section className="segment-details-card">
                <h2>Segment Conditions</h2>

                {segment.conditions?.length ? (
                    <div className="segment-conditions">
                        {segment.conditions.map((condition, index) => (
                            <div className="segment-condition" key={index}>
                                <span>{condition.field}</span>
                                <span>{condition.operator}</span>
                                <strong>{String(condition.value)}</strong>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="segment-details-muted">
                        No conditions configured for this segment.
                    </p>
                )}
            </section>

            <section className="segment-details-card">
                <h2>Customers in Segment</h2>

                {segment.customers?.length ? (
                    <div className="segment-customer-list">
                        {segment.customers.map((customer) => (
                            <button
                                key={customer.customerId}
                                type="button"
                                className="segment-customer-item"
                                onClick={() =>
                                    navigate(`/customers/${customer.customerId}`)
                                }
                            >
                                <div className="segment-customer-avatar">
                                    {customer.name.charAt(0)}
                                </div>

                                <div>
                                    <strong>{customer.name}</strong>
                                    <span>{customer.customerId}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="segment-details-muted">
                        Customer details are not available for this segment.
                    </p>
                )}
            </section>
        </div>
    );
}