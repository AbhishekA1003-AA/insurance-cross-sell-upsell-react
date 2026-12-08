import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { DataTable } from "@/app/components/common/DataTable/DataTable";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./SegmentsPage.css";

interface Segment {
    segmentId: string;
    name: string;
    description?: string;
    customerCount?: number;
    status?: string;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export default function SegmentsPage() {
    const navigate = useNavigate();

    const segmentsQuery = useQuery({
        queryKey: ["segments"],
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<Segment[]>>("/segments");

            return response.data.data;
        },
    });

    if (segmentsQuery.isLoading) {
        return <LoadingState message="Loading segments..." />;
    }

    if (segmentsQuery.isError) {
        return (
            <ErrorState
                title="Unable to load segments"
                message="Segment information could not be retrieved."
                onRetry={() => segmentsQuery.refetch()}
            />
        );
    }

    const segments = segmentsQuery.data ?? [];

    const columns = [
        {
            key: "segmentId",
            header: "Segment ID",
        },
        {
            key: "name",
            header: "Segment Name",
        },
        {
            key: "description",
            header: "Description",
            render: (segment: Segment) => segment.description ?? "-",
        },
        {
            key: "customerCount",
            header: "Customers",
            render: (segment: Segment) =>
                (segment.customerCount ?? 0).toLocaleString(),
        },
        {
            key: "status",
            header: "Status",
            render: (segment: Segment) => (
                <StatusBadge status={segment.status ?? "active"} />
            ),
        },
        {
            key: "actions",
            header: "Action",
            render: (segment: Segment) => (
                <button
                    type="button"
                    className="segment-view-button"
                    onClick={(event) => {
                        event.stopPropagation();
                        navigate(`/segments/${segment.segmentId}`);
                    }}
                >
                    <Eye size={16} />
                    View
                </button>
            ),
        },
    ];

    return (
        <div className="segments-page">
            <PageHeader
                title="Segments"
                description="Manage customer segments based on customer attributes and behavior."
            />

            {segments.length === 0 ? (
                <EmptyState
                    title="No segments available"
                    message="Segments will appear here when configured."
                />
            ) : (
                <DataTable
                    columns={columns}
                    data={segments}
                    rowKey={(segment) => segment.segmentId}
                    onRowClick={(segment) =>
                        navigate(`/segments/${segment.segmentId}`)
                    }
                />
            )}
        </div>
    );
}