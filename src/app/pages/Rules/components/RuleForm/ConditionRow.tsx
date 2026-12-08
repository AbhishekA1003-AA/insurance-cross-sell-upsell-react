
import type {
    RuleCondition,
    RuleFieldOption,
} from "../../types/rules.types";

import {
    getOperatorLabel,
    updateConditionField,
} from "../../utils/rules.utils";

interface Props {
    condition: RuleCondition;
    fields: RuleFieldOption[];
    onChange: (updates: Partial<RuleCondition>) => void;
}

export default function ConditionRow({
    condition,
    fields,
    onChange,
}: Props) {
    const availableOperators = fields.find(
        (field) => field.value === condition.field,
    )?.operators ?? [];

    const noValueRequired = [
        "is_empty",
        "is_not_empty",
    ].includes(condition.operator);

    const handleFieldChange = (fieldPath: string) => {
        const updated = updateConditionField(
            condition,
            fieldPath,
            fields,
        );

        onChange(updated);
    };

    const handleValueChange = (value: string | number | boolean | string[]) => {
        onChange({ value });
    };

    return (
        <div className="condition-row">
            <div className="form-field">
                <label>Field</label>
                <select
                    value={condition.field}
                    onChange={(event) => handleFieldChange(event.target.value)}
                >
                    <option value="">Select field</option>

                    {fields.map((field) => (
                        <option value={field.value} key={field.value}>
                            {field.label}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-field">
                <label>Operator</label>
                <select
                    value={condition.operator}
                    disabled={!condition.field}
                    onChange={(event) =>
                        onChange({
                            operator: event.target.value as RuleCondition["operator"],
                            value: "",
                        })
                    }
                >
                    {availableOperators.map((operator) => (
                        <option value={operator} key={operator}>
                            {getOperatorLabel(operator)}
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-field">
                <label>Value</label>

                {noValueRequired ? (
                    <input value="Not required" readOnly disabled />
                ) : condition.dataType === "boolean" ? (
                    <select
                        value={String(condition.value ?? true)}
                        onChange={(event) =>
                            handleValueChange(event.target.value === "true")
                        }
                    >
                        <option value="true">True</option>
                        <option value="false">False</option>
                    </select>
                ) : condition.dataType === "number" ? (
                    <input
                        type="number"
                        value={typeof condition.value === "number" ? condition.value : ""}
                        onChange={(event) =>
                            handleValueChange(
                                event.target.value === "" ? "" : Number(event.target.value),
                            )
                        }
                        placeholder="Enter number"
                    />
                ) : condition.dataType === "date" ? (
                    <input
                        type="date"
                        value={String(condition.value ?? "")}
                        onChange={(event) => handleValueChange(event.target.value)}
                    />
                ) : condition.operator === "in" || condition.operator === "not_in" ? (
                    <input
                        value={Array.isArray(condition.value)
                            ? condition.value.join(", ")
                            : String(condition.value ?? "")}
                        onChange={(event) =>
                            handleValueChange(
                                event.target.value
                                    .split(",")
                                    .map((item) => item.trim())
                                    .filter(Boolean),
                            )
                        }
                        placeholder="Value 1, Value 2"
                    />
                ) : (
                    <input
                        type="text"
                        value={String(condition.value ?? "")}
                        onChange={(event) => handleValueChange(event.target.value)}
                        placeholder="Enter value"
                    />
                )}
            </div>
        </div>
    );
}
