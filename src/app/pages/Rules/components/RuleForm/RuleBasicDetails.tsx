
import type {
    RuleBuilderOptions,
    RulePayload,
} from "../../types/rules.types";

import RuleScore from "../RuleScore";

interface Props {
    values: RulePayload;
    options: RuleBuilderOptions;
    errors: Record<string, string>;
    onChange: (updates: Partial<RulePayload>) => void;
}

export default function RuleBasicDetails({
    values,
    options,
    errors,
    onChange,
}: Props) {
    const handleRuleTypeChange = (
        ruleType: RulePayload["ruleType"],
    ) => {
        onChange({
            ruleType,
            classification:
                ruleType === "mandatory_gate" ? null : "cross_sell",
            priority:
                ruleType === "mandatory_gate" ? null : "P3",
        });
    };

    const handleProductChange = (
        productValue: string,
        checked: boolean,
    ) => {
        const productType = checked
            ? [...values.productType, productValue]
            : values.productType.filter(
                (product) => product !== productValue,
            );

        onChange({ productType });
    };

    return (
        <section className="rule-form-section">
            <div className="form-section-heading">
                <span>01</span>
                <div>
                    <h3>Basic Details</h3>
                    <p>
                        Define the rule identity and business classification.
                    </p>
                </div>
            </div>

            <div className="form-grid">
                {/* Rule Name */}
                <div className="form-field full-width">
                    <label htmlFor="rule-name">Rule Name *</label>
                    <input
                        id="rule-name"
                        type="text"
                        value={values.name}
                        onChange={(event) =>
                            onChange({ name: event.target.value })
                        }
                        placeholder="e.g. Low Life Coverage"
                    />

                    {errors.name && (
                        <span className="field-error">
                            {errors.name}
                        </span>
                    )}
                </div>

                {/* Description */}
                <div className="form-field full-width">
                    <label htmlFor="rule-description">
                        Description
                    </label>
                    <textarea
                        id="rule-description"
                        rows={3}
                        value={values.description}
                        onChange={(event) =>
                            onChange({
                                description: event.target.value,
                            })
                        }
                        placeholder="Describe the business objective..."
                    />
                </div>

                {/* Category */}
                <div className="form-field">
                    <label htmlFor="rule-category">
                        Rule Category *
                    </label>
                    <select
                        id="rule-category"
                        value={values.category}
                        onChange={(event) =>
                            onChange({
                                category: event.target.value,
                            })
                        }
                    >
                        <option value="">Select category</option>

                        {options.categories.map((category) => (
                            <option
                                key={category.value}
                                value={category.value}
                            >
                                {category.label}
                            </option>
                        ))}
                    </select>

                    {errors.category && (
                        <span className="field-error">
                            {errors.category}
                        </span>
                    )}
                </div>

                {/* Rule Type */}
                <div className="form-field">
                    <label htmlFor="rule-type">
                        Rule Type *
                    </label>
                    <select
                        id="rule-type"
                        value={values.ruleType}
                        onChange={(event) =>
                            handleRuleTypeChange(
                                event.target.value as RulePayload["ruleType"],
                            )
                        }
                    >
                        {options.ruleTypes.map((type) => (
                            <option key={type} value={type}>
                                {type === "mandatory_gate"
                                    ? "Mandatory Gate"
                                    : "Opportunity"}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Classification */}
                {values.ruleType === "opportunity" && (
                    <>
                        <div className="form-field">
                            <label htmlFor="rule-classification">
                                Classification *
                            </label>
                            <select
                                id="rule-classification"
                                value={values.classification ?? ""}
                                onChange={(event) =>
                                    onChange({
                                        classification: event.target.value as
                                            RulePayload["classification"],
                                    })
                                }
                            >
                                <option value="">
                                    Select classification
                                </option>

                                {options.classifications.map((item) => (
                                    <option key={item} value={item}>
                                        {item === "cross_sell"
                                            ? "Cross-sell"
                                            : "Upsell"}
                                    </option>
                                ))}
                            </select>

                            {errors.classification && (
                                <span className="field-error">
                                    {errors.classification}
                                </span>
                            )}
                        </div>

                        {/* Priority */}
                        <div className="form-field">
                            <label htmlFor="rule-priority">
                                Priority *
                            </label>
                            <select
                                id="rule-priority"
                                value={values.priority ?? ""}
                                onChange={(event) =>
                                    onChange({
                                        priority: event.target.value as
                                            RulePayload["priority"],
                                    })
                                }
                            >
                                <option value="">
                                    Select priority
                                </option>

                                {options.priorities.map((priority) => (
                                    <option
                                        key={priority.value}
                                        value={priority.value}
                                    >
                                        {priority.label}
                                    </option>
                                ))}
                            </select>

                            {errors.priority && (
                                <span className="field-error">
                                    {errors.priority}
                                </span>
                            )}
                        </div>

                        {/* Calculated Score */}
                        <div className="form-field full-width">
                            <RuleScore
                                priority={values.priority}
                                priorities={options.priorities}
                            />
                        </div>
                    </>
                )}

                {/* Mandatory Gate Information */}
                {values.ruleType === "mandatory_gate" && (
                    <div className="form-field full-width">
                        <div className="mandatory-gate-notice">
                            <strong>Mandatory Gate</strong>
                            <span>
                                Mandatory gates are hard eligibility
                                conditions. They do not have a priority
                                or opportunity score.
                            </span>
                        </div>
                    </div>
                )}

                {/* Status */}
                <div className="form-field">
                    <label htmlFor="rule-status">
                        Rule Status
                    </label>
                    <select
                        id="rule-status"
                        value={values.status}
                        onChange={(event) =>
                            onChange({
                                status: event.target.value as
                                    RulePayload["status"],
                            })
                        }
                    >
                        {options.statuses.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Customer Scope */}
                <div className="form-field">
                    <label htmlFor="rule-customer-scope">
                        Customer Scope
                    </label>
                    <input
                        id="rule-customer-scope"
                        type="text"
                        value={values.customerScope}
                        onChange={(event) =>
                            onChange({
                                customerScope: event.target.value,
                            })
                        }
                        placeholder="Individual customers"
                    />
                </div>

                {/* Recommended Products */}
                <div className="form-field full-width">
                    <label>Recommended Products</label>

                    <div className="product-checkbox-grid">
                        {options.products.map((product) => (
                            <label
                                key={product.value}
                                className="product-checkbox"
                            >
                                <input
                                    type="checkbox"
                                    checked={values.productType.includes(
                                        product.value,
                                    )}
                                    onChange={(event) =>
                                        handleProductChange(
                                            product.value,
                                            event.target.checked,
                                        )
                                    }
                                />

                                <span>{product.label}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
