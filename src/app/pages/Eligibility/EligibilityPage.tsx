import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { SearchInput } from "@/app/components/common/SearchInput/SearchInput";
import { DataTable } from "@/app/components/common/DataTable/DataTable";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./EligibilityPage.css";

interface EligibilityRecord {
    customerId: string;
    customerName: string;
    eligible: boolean;
    matchedRules?: unknown[];
    matchedSegments?: unknown[];
    opportunities?: string[];
    reasons?: string[];
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

interface EligibilityPayload {
    customers: Array<{
        customer: {
            customer_id: string;
            personal_details: {
                first_name: string;
                middle_name: string;
                last_name: string;
            };
        };
        eligibility: {
            eligible: boolean;
            reasons: string[];
        };
        matchedRules: unknown[];
        matchedSegments: unknown[];
        opportunities: string[];
    }>;
}

export default function EligibilityPage() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const eligibilityQuery = useQuery({
        queryKey: ["eligibility"],
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<EligibilityPayload>>(
                "/eligibility",
            );

            return response.data.data.customers.map((item) => ({
                customerId: item.customer.customer_id,
                customerName: [
                    item.customer.personal_details.first_name,
                    item.customer.personal_details.middle_name,
                    item.customer.personal_details.last_name,
                ]
                    .filter(Boolean)
                    .join(" "),
                eligible: item.eligibility.eligible,
                matchedRules: item.matchedRules,
                matchedSegments: item.matchedSegments,
                opportunities: item.opportunities,
                reasons: item.eligibility.reasons,
            }));
        },
    });

    if (eligibilityQuery.isLoading) {
        return <LoadingState message="Evaluating customer eligibility..." />;
    }

    if (eligibilityQuery.isError) {
        return (
            <ErrorState
                title="Unable to load eligibility"
                message="Eligibility results could not be retrieved."
                onRetry={() => eligibilityQuery.refetch()}
            />
        );
    }

    const records = eligibilityQuery.data ?? [];

    const filteredRecords = records.filter((record) => {
        const matchesSearch =
            !search ||
            record.customerName.toLowerCase().includes(search.toLowerCase()) ||
            record.customerId.toLowerCase().includes(search.toLowerCase());

        const matchesFilter =
            filter === "all" ||
            (filter === "eligible" && record.eligible) ||
            (filter === "ineligible" && !record.eligible);

        return matchesSearch && matchesFilter;
    });

    const columns = [
        {
            key: "customerId",
            header: "Customer ID",
        },
        {
            key: "customerName",
            header: "Customer Name",
        },
        {
            key: "eligible",
            header: "Eligibility",
            render: (record: EligibilityRecord) => (
                <StatusBadge
                    status={record.eligible ? "eligible" : "ineligible"}
                    label={record.eligible ? "Eligible" : "Ineligible"}
                />
            ),
        },
        {
            key: "matchedRules",
            header: "Matched Rules",
            render: (record: EligibilityRecord) =>
                record.matchedRules?.length ?? 0,
        },
        {
            key: "matchedSegments",
            header: "Matched Segments",
            render: (record: EligibilityRecord) =>
                record.matchedSegments?.length ?? 0,
        },
        {
            key: "opportunities",
            header: "Opportunities",
            render: (record: EligibilityRecord) =>
                record.opportunities?.length ?? 0,
        },
    ];

    const eligibleCount = records.filter((record) => record.eligible).length;
    const ineligibleCount = records.length - eligibleCount;

    return (
        <div className="eligibility-page">
            <PageHeader
                title="Eligibility"
                description="Review customer eligibility based on configured rules and segments."
            />

            <section className="eligibility-summary">
                <div className="eligibility-summary-card">
                    <span>Total Evaluated</span>
                    <strong>{records.length}</strong>
                </div>

                <div className="eligibility-summary-card eligible">
                    <span>Eligible</span>
                    <strong>{eligibleCount}</strong>
                </div>

                <div className="eligibility-summary-card ineligible">
                    <span>Ineligible</span>
                    <strong>{ineligibleCount}</strong>
                </div>
            </section>

            <div className="eligibility-toolbar">
                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Search customer..."
                />

                <select
                    className="eligibility-filter"
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                >
                    <option value="all">All Customers</option>
                    <option value="eligible">Eligible</option>
                    <option value="ineligible">Ineligible</option>
                </select>
            </div>

            {filteredRecords.length === 0 ? (
                <EmptyState
                    title="No eligibility records found"
                    message="Try changing the search or filter."
                />
            ) : (
                <DataTable
                    columns={columns}
                    data={filteredRecords}
                    rowKey={(record) => record.customerId}
                    onRowClick={(record) =>
                        navigate(`/customers/${record.customerId}`)
                    }
                />
            )}
        </div>
    );
}