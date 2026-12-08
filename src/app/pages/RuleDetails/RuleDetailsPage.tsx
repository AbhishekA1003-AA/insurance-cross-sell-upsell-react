import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./RuleDetailsPage.css";

interface RuleCondition {
    field: string;
    operator: string;
    value: unknown;
}

interface Rule {
    ruleId: string;
    name: string;
    description?: string;
    category?: string;
    priority?: number;
    status?: string;
    conditions?: RuleCondition[];
    actions?: unknown[];
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export default function RuleDetailsPage() {
    const { ruleId } = useParams();
    const navigate = useNavigate();

    const ruleQuery = useQuery({
        queryKey: ["rule", ruleId],
        enabled: Boolean(ruleId),
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<Rule>>(
                `/rules/${ruleId}`,
            );

            return response.data.data;
        },
    });

    if (ruleQuery.isLoading) {
        return <LoadingState message="Loading rule details..." />;
    }

    if (ruleQuery.isError) {
        return (
            <ErrorState
                title="Unable to load rule"
                message="Rule details could not be retrieved."
                onRetry={() => ruleQuery.refetch()}
            />
        );
    }

    const rule = ruleQuery.data;

    if (!rule) {
        return (
            <EmptyState
                title="Rule not found"
                message="The requested rule does not exist."
            />
        );
    }

    return (
        <div className="rule-details-page">
            <PageHeader
                title={rule.name}
                description={rule.description ?? "Rule details"}
                actions={
                    <button
                        type="button"
                        className="rule-back-button"
                        onClick={() => navigate("/rules")}
                    >
                        <ArrowLeft size={16} />
                        Back to Rules
                    </button>
                }
            />

            <section className="rule-details-card">
                <div className="rule-details-summary">
                    <div>
                        <span>Rule ID</span>
                        <strong>{rule.ruleId}</strong>
                    </div>

                    <div>
                        <span>Category</span>
                        <strong>{rule.category ?? "-"}</strong>
                    </div>

                    <div>
                        <span>Priority</span>
                        <strong>{rule.priority ?? "-"}</strong>
                    </div>

                    <div>
                        <span>Status</span>
                        <StatusBadge status={rule.status ?? "active"} />
                    </div>
                </div>
            </section>

            <section className="rule-details-card">
                <h2>Rule Conditions</h2>

                {rule.conditions?.length ? (
                    <div className="rule-condition-list">
                        {rule.conditions.map((condition, index) => (
                            <div className="rule-condition" key={index}>
                                <div>
                                    <span>Field</span>
                                    <strong>{condition.field}</strong>
                                </div>

                                <div>
                                    <span>Operator</span>
                                    <strong>{condition.operator}</strong>
                                </div>

                                <div>
                                    <span>Value</span>
                                    <strong>{String(condition.value)}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="rule-details-muted">
                        No conditions configured.
                    </p>
                )}
            </section>

            <section className="rule-details-card">
                <h2>Rule Actions</h2>

                {rule.actions?.length ? (
                    <pre className="rule-json">
                        {JSON.stringify(rule.actions, null, 2)}
                    </pre>
                ) : (
                    <p className="rule-details-muted">
                        No actions configured.
                    </p>
                )}
            </section>
        </div>
    );
}