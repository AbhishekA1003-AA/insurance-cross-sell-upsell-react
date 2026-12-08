
import { Plus, Trash2 } from "lucide-react";

import type {
    RuleConditionGroup,
    RuleFieldOption,
    RulePayload,
} from "../../types/rules.types";

import {
    EMPTY_CONDITION_GROUP,
} from "../../utils/rules.utils";

import ConditionGroup from "@/app/pages/Rules/components/RuleForm/ConditionGroup";

interface Props {
    values: RulePayload;
    fields: RuleFieldOption[];
    errors: Record<string, string>;
    onChange: (updates: Partial<RulePayload>) => void;
}

export default function RuleConditions({
    values,
    fields,
    errors,
    onChange,
}: Props) {
    const updateGroup = (updatedGroup: RuleConditionGroup) => {
        onChange({
            conditionGroups: values.conditionGroups.map((group) =>
                group.id === updatedGroup.id ? updatedGroup : group,
            ),
        });
    };

    const removeGroup = (id: string) => {
        onChange({
            conditionGroups: values.conditionGroups.filter(
                (group) => group.id !== id,
            ),
        });
    };

    const addGroup = () => {
        onChange({
            conditionGroups: [
                ...values.conditionGroups,
                EMPTY_CONDITION_GROUP(),
            ],
        });
    };

    return (
        <section className="rule-form-section">
            <div className="form-section-heading">
                <span>02</span>
                <div>
                    <h3>Conditions</h3>
                    <p>Define the conditions that determine rule eligibility.</p>
                </div>
            </div>

            <div className="condition-logic-control">
                <label htmlFor="root-match-logic">Group matching logic</label>
                <select
                    id="root-match-logic"
                    value={values.matchLogic}
                    onChange={(event) =>
                        onChange({
                            matchLogic: event.target.value as RulePayload["matchLogic"],
                        })
                    }
                >
                    <option value="ALL">ALL groups must match</option>
                    <option value="ANY">ANY group can match</option>
                </select>
            </div>

            {values.conditionGroups.map((group, index) => (
                <div className="condition-group-wrapper" key={group.id}>
                    <div className="condition-group-toolbar">
                        <strong>Group {index + 1}</strong>
                        <button
                            type="button"
                            className="icon-danger-button"
                            onClick={() => removeGroup(group.id)}
                            disabled={values.conditionGroups.length === 1}
                            title="Remove group"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>

                    <ConditionGroup
                        group={group}
                        fields={fields}
                        onChange={updateGroup}
                    />
                </div>
            ))}

            {errors.conditions && (
                <span className="field-error">{errors.conditions}</span>
            )}

            <button
                type="button"
                className="add-condition-button"
                onClick={addGroup}
            >
                <Plus size={16} />
                Add condition group
            </button>
        </section>
    );
}
