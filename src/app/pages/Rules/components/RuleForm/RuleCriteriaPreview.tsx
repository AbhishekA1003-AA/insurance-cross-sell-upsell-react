
import type { RulePayload } from "../../types/rules.types";

import {
    getOperatorLabel,
    getMatchLogicLabel,
} from "../../utils/rules.utils";

interface Props {
    values: RulePayload;
}

export default function RuleCriteriaPreview({ values }: Props) {
    return (
        <section className="rule-form-section">
            <div className="form-section-heading">
                <span>03</span>
                <div>
                    <h3>Criteria Preview</h3>
                    <p>Review the configured matching conditions.</p>
                </div>
            </div>

            <div className="criteria-preview">
                <div className="criteria-preview-title">
                    <strong>Eligibility logic</strong>
                    <span>{getMatchLogicLabel(values.matchLogic)}</span>
                </div>

                {values.conditionGroups.map((group, groupIndex) => (
                    <div key={group.id} className="criteria-preview-group">
                        <div className="criteria-group-label">
                            Group {groupIndex + 1} · {group.logic}
                        </div>

                        {group.conditions.map((condition, conditionIndex) => (
                            <div key={condition.id} className="criteria-preview-condition">
                                {conditionIndex > 0 && (
                                    <span className="criteria-join">{group.logic}</span>
                                )}

                                <span>{condition.label || "Select field"}</span>
                                <b>{getOperatorLabel(condition.operator)}</b>
                                <strong>
                                    {Array.isArray(condition.value)
                                        ? condition.value.join(", ")
                                        : String(condition.value ?? "—")}
                                </strong>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="form-field criteria-text-field">
                <label htmlFor="rule-criteria">Business Criteria Description</label>
                <textarea
                    id="rule-criteria"
                    rows={3}
                    value={values.criteria}
                    readOnly
                    placeholder="Criteria will be represented by the configured conditions."
                />
            </div>
        </section>
    );
}
