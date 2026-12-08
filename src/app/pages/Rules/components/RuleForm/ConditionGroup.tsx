
import { Plus, Trash2 } from "lucide-react";

import type {
    RuleConditionGroup,
    RuleFieldOption,
} from "../../types/rules.types";

import { EMPTY_CONDITION } from "../../utils/rules.utils";
import ConditionRow from "@/app/pages/Rules/components/RuleForm/ConditionRow";

interface Props {
    group: RuleConditionGroup;
    fields: RuleFieldOption[];
    onChange: (group: RuleConditionGroup) => void;
}

export default function ConditionGroup({
    group,
    fields,
    onChange,
}: Props) {
    const updateCondition = (
        conditionId: string,
        updates: Partial<RuleConditionGroup["conditions"][number]>,
    ) => {
        onChange({
            ...group,
            conditions: group.conditions.map((condition) =>
                condition.id === conditionId
                    ? { ...condition, ...updates }
                    : condition,
            ),
        });
    };

    const addCondition = () => {
        onChange({
            ...group,
            conditions: [...group.conditions, EMPTY_CONDITION()],
        });
    };

    const removeCondition = (id: string) => {
        onChange({
            ...group,
            conditions: group.conditions.filter(
                (condition) => condition.id !== id,
            ),
        });
    };

    return (
        <div className="condition-group">
            <div className="condition-group-logic">
                <label>Conditions inside this group</label>
                <select
                    value={group.logic}
                    onChange={(event) =>
                        onChange({
                            ...group,
                            logic: event.target.value as RuleConditionGroup["logic"],
                        })
                    }
                >
                    <option value="ALL">ALL conditions</option>
                    <option value="ANY">ANY condition</option>
                </select>
            </div>

            {group.conditions.map((condition, index) => (
                <div key={condition.id} className="condition-row-wrapper">
                    {index > 0 && (
                        <div className="condition-join-label">{group.logic}</div>
                    )}

                    <div className="condition-row-with-action">
                        <ConditionRow
                            condition={condition}
                            fields={fields}
                            onChange={(updates) =>
                                updateCondition(condition.id, updates)
                            }
                        />

                        <button
                            type="button"
                            className="icon-danger-button"
                            disabled={group.conditions.length === 1}
                            onClick={() => removeCondition(condition.id)}
                            title="Remove condition"
                        >
                            <Trash2 size={15} />
                        </button>
                    </div>
                </div>
            ))}

            <button
                type="button"
                className="add-condition-button"
                onClick={addCondition}
            >
                <Plus size={15} />
                Add condition
            </button>
        </div>
    );
}
