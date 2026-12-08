
import {
    X,
    Pencil,
    Trash2,
    GitBranch,
    CalendarDays,
    Database,
    Package,
    FileText,
    Lightbulb,
} from "lucide-react";

import type {
    Rule,
    RuleBuilderOptions,
} from "../../types/rules.types";

import {
    getClassificationLabel,
    getMatchLogicLabel,
    getOperatorLabel,
} from "../../utils/rules.utils";

import RuleActions from "../RuleActions";
import "./rule.details.css";

interface Props {
    rule: Rule;
    options: RuleBuilderOptions;
    onClose: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onUpdated?: (rule: Rule) => void;
}

export default function RuleDetails({
    rule,
    options,
    onClose,
    onEdit,
    onDelete,
    onUpdated,
}: Props) {
    const getProductLabel = (value: string) =>
        options.products.find(
            (product) => product.value === value,
        )?.label ?? value;

    const formatDate = (date?: string) => {
        if (!date) return "—";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) return date;

        return new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        }).format(parsedDate);
    };

    return (
        <div
            className="rule-details-backdrop"
            onMouseDown={onClose}
        >
            <aside
                className="rule-details-panel"
                onMouseDown={(event) => event.stopPropagation()}
            >
                {/* Header */}
                <header className="rule-details-header">
                    <div>
                        <span className="details-eyebrow">
                            {rule.ruleId}
                        </span>
                        <h2>{rule.name}</h2>
                        <p>{rule.description}</p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close rule details"
                    >
                        <X size={20} />
                    </button>
                </header>

                {/* Actions */}
                <div className="rule-details-actions">
                    <RuleActions
                        rule={rule}
                        onUpdated={(updatedRule) =>
                            onUpdated?.(updatedRule)
                        }
                    />

                    <button
                        type="button"
                        className="rules-secondary-button"
                        disabled={!rule.isEditable}
                        onClick={onEdit}
                    >
                        <Pencil size={15} />
                        Edit
                    </button>

                    <button
                        type="button"
                        className="rules-danger-button"
                        disabled={!rule.isDeletable}
                        onClick={onDelete}
                    >
                        <Trash2 size={15} />
                        Delete
                    </button>
                </div>

                <div className="rule-details-body">
                    {/* Overview */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <FileText size={17} />
                            <h3>Rule Overview</h3>
                        </div>

                        <p className="details-description">
                            {rule.description ||
                                "No description provided."}
                        </p>

                        <div className="details-grid">
                            <div>
                                <span>Rule Type</span>
                                <strong>
                                    {rule.ruleType === "mandatory_gate"
                                        ? "Mandatory Gate"
                                        : "Opportunity"}
                                </strong>
                            </div>

                            <div>
                                <span>Classification</span>
                                <strong>
                                    {getClassificationLabel(
                                        rule.classification,
                                    )}
                                </strong>
                            </div>

                            <div>
                                <span>Priority</span>
                                <strong>{rule.priority ?? "N/A"}</strong>
                            </div>

                            <div>
                                <span>Calculated Score</span>
                                <strong>{rule.score ?? "N/A"}</strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong
                                    className={`status-text status-${rule.status.toLowerCase()}`}
                                >
                                    {rule.status}
                                </strong>
                            </div>

                            <div>
                                <span>Customer Scope</span>
                                <strong>
                                    {rule.customerScope || "—"}
                                </strong>
                            </div>

                            <div>
                                <span>System Rule</span>
                                <strong>
                                    {rule.isSystemRule ? "Yes" : "No"}
                                </strong>
                            </div>

                            <div>
                                <span>Parent Rule</span>
                                <strong>
                                    {rule.parentRuleId ?? "Root Rule"}
                                </strong>
                            </div>
                        </div>
                    </section>

                    {/* Products */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <Package size={17} />
                            <h3>Recommended Products</h3>
                        </div>

                        <div className="details-tags">
                            {rule.productType.length > 0 ? (
                                rule.productType.map((product) => (
                                    <span key={product}>
                                        {getProductLabel(product)}
                                    </span>
                                ))
                            ) : (
                                <span className="empty-detail">
                                    No products configured
                                </span>
                            )}
                        </div>
                    </section>

                    {/* Conditions */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <GitBranch size={17} />
                            <h3>Eligibility Conditions</h3>
                        </div>

                        <div className="details-logic-summary">
                            {getMatchLogicLabel(rule.matchLogic)}
                        </div>

                        {rule.conditionGroups.map(
                            (group, groupIndex) => (
                                <div
                                    className="details-condition-group"
                                    key={group.id}
                                >
                                    <div className="condition-group-title">
                                        <span>
                                            Group {groupIndex + 1}
                                        </span>
                                        <b>{group.logic}</b>
                                    </div>

                                    {group.conditions.map(
                                        (condition, conditionIndex) => (
                                            <div
                                                className="details-condition"
                                                key={condition.id}
                                            >
                                                <div className="details-condition-field">
                                                    <span>
                                                        {condition.label ||
                                                            condition.field}
                                                    </span>
                                                    <small>
                                                        {condition.field}
                                                    </small>
                                                </div>

                                                <div className="details-condition-operator">
                                                    {getOperatorLabel(
                                                        condition.operator,
                                                    )}
                                                </div>

                                                <div className="details-condition-value">
                                                    {condition.operator === "is_empty" ||
                                                    condition.operator === "is_not_empty"
                                                        ? "—"
                                                        : Array.isArray(condition.value)
                                                            ? condition.value.join(", ")
                                                            : String(
                                                                condition.value ?? "—",
                                                            )}
                                                </div>

                                                {conditionIndex <
                                                    group.conditions.length - 1 && (
                                                    <span className="details-condition-join">
                                                        {group.logic}
                                                    </span>
                                                )}
                                            </div>
                                        ),
                                    )}
                                </div>
                            ),
                        )}
                    </section>

                    {/* Criteria */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <FileText size={17} />
                            <h3>Business Criteria</h3>
                        </div>

                        <p className="details-description">
                            {rule.criteria || "No criteria description."}
                        </p>
                    </section>

                    {/* Recommendation */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <Lightbulb size={17} />
                            <h3>Recommendation</h3>
                        </div>

                        <div className="details-recommendation">
                            {rule.recommendation ||
                                "No recommendation configured."}
                        </div>
                    </section>

                    {/* Dependencies */}
                    <section className="details-section">
                        <div className="details-section-heading">
                            <Database size={17} />
                            <h3>Data Dependencies</h3>
                        </div>

                        <div className="details-dependencies">
                            {rule.dataDependencies.length > 0 ? (
                                rule.dataDependencies.map((dependency) => (
                                    <code key={dependency}>
                                        {dependency}
                                    </code>
                                ))
                            ) : (
                                <span className="empty-detail">
                                    No dependencies configured
                                </span>
                            )}
                        </div>
                    </section>

                    {/* Tags */}
                    {rule.tags.length > 0 && (
                        <section className="details-section">
                            <div className="details-section-heading">
                                <Package size={17} />
                                <h3>Tags</h3>
                            </div>

                            <div className="details-tags">
                                {rule.tags.map((tag) => (
                                    <span key={tag}>{tag}</span>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Timestamps */}
                    <section className="details-section details-timestamps">
                        <div>
                            <CalendarDays size={14} />
                            <span>Created: {formatDate(rule.createdAt)}</span>
                        </div>

                        <div>
                            <CalendarDays size={14} />
                            <span>Last Updated: {formatDate(rule.updatedAt)}</span>
                        </div>
                    </section>
                </div>
            </aside>
        </div>
    );
}
