
import {
    ChevronLeft,
    ChevronRight,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";

import type {
    Rule,
    RuleBuilderOptions,
    RulePagination,
} from "../../types/rules.types";

import {
    getClassificationLabel,
    getPriorityClass,
    getProductLabel,
    getStatusClass,
} from "../../utils/rules.utils";

import "./rule.table.css";

interface Props {
    rules: Rule[];
    options: RuleBuilderOptions;
    categoryCounts: number;
    loading: boolean;
    pagination?: RulePagination;
    selectedRuleId?: string;
    onSelect: (rule: Rule) => void;
    onEdit: (rule: Rule) => void;
    onDelete: (rule: Rule) => void;
    onPageChange: (page: number) => void;
}

export default function RulesTable({
    rules,
    options,
    categoryCounts,
    loading,
    pagination,
    selectedRuleId,
    onSelect,
    onEdit,
    onDelete,
    onPageChange,
}: Props) {
    return (
        <div className="rules-table-container">
            <div className="rules-table-heading">
                <div>
                    <h2>Business Rules</h2>
                    <p>Manage customer eligibility and product opportunities.</p>
                </div>

                <span className="rules-result-count">
                    {categoryCounts ?? 0} rules
                </span>
            </div>

            <div className="rules-table-scroll">
                <table className="rules-table">
                    <thead>
                        <tr>
                            <th>Rule</th>
                            <th>Classification</th>
                            <th>Priority</th>
                            <th>Score</th>
                            <th>Status</th>
                            <th>Products</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="table-message">
                                    Loading rules...
                                </td>
                            </tr>
                        ) : rules.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="table-message">
                                    No rules found. Try changing your filters.
                                </td>
                            </tr>
                        ) : rules.map((rule) => (
                            <tr
                                key={rule.id}
                                className={selectedRuleId === rule.id ? "selected" : ""}
                                onClick={() => onSelect(rule)}
                            >
                                <td>
                                    <div className="rule-name-cell">
                                        <strong>{rule.name}</strong>
                                        <span>{rule.ruleId}</span>
                                    </div>
                                </td>

                                <td>
                                    <span className={`classification-tag ${rule.classification ?? "gate"}`}>
                                        {getClassificationLabel(rule.classification)}
                                    </span>
                                </td>

                                <td>
                                    {rule.priority ? (
                                        <span className={`priority-tag ${getPriorityClass(rule.priority)}`}>
                                            {rule.priority}
                                        </span>
                                    ) : "—"}
                                </td>

                                <td className="score-cell">
                                    {rule.score ?? "—"}
                                </td>

                                <td>
                                    <span className={`status-tag ${getStatusClass(rule.status)}`}>
                                        {rule.status}
                                    </span>
                                </td>

                                <td>
                                    <div className="product-tags">
                                        {rule.productType.length ? rule.productType.map((product) => getProductLabel(options, product)).join(", ") : "—"}
                                    </div>
                                </td>

                                <td>
                                    <div className="table-actions" onClick={(event) => event.stopPropagation()}>
                                        <button
                                            type="button"
                                            title="View rule"
                                            onClick={() => onSelect(rule)}
                                        >
                                            <Eye size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            title="Edit rule"
                                            disabled={!rule.isEditable}
                                            onClick={() => onEdit(rule)}
                                        >
                                            <Pencil size={16} />
                                        </button>

                                        <button
                                            type="button"
                                            title="Delete rule"
                                            disabled={!rule.isDeletable}
                                            onClick={() => onDelete(rule)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {pagination && (
                <footer className="rules-pagination">
                    <span>
                        Page {pagination.page} of {Math.max(1, pagination.totalPages)}
                        {" · "}
                        {pagination.total} total records
                    </span>

                    <div>
                        <button
                            type="button"
                            disabled={pagination.page <= 1}
                            onClick={() => onPageChange(pagination.page - 1)}
                        >
                            <ChevronLeft size={17} />
                        </button>

                        <button
                            type="button"
                            disabled={pagination.page >= pagination.totalPages}
                            onClick={() => onPageChange(pagination.page + 1)}
                        >
                            <ChevronRight size={17} />
                        </button>
                    </div>
                </footer>
            )}
        </div>
    );
}
