
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { toast } from "react-hot-toast";

import type {
    Rule,
    RuleBuilderOptions,
    RulePayload,
} from "../../types/rules.types";

import {
    getRuleInitialValues,
    getRulePayload,
    validateRuleForm,
} from "../../utils/rules.utils";

import {
    useCreateRule,
    useUpdateRule,
} from "../../hooks/useRules";

import RuleBasicDetails from "@/app/pages/Rules/components/RuleForm/RuleBasicDetails";
import RuleConditions from "@/app/pages/Rules/components/RuleForm/RuleConditions";
import RuleCriteriaPreview from "@/app/pages/Rules/components/RuleForm/RuleCriteriaPreview";
import "./rule.form.css";

interface Props {
    mode: "create" | "edit";
    rule: Rule | null;
    options: RuleBuilderOptions;
    onClose: () => void;
    onSuccess: (rule: Rule) => void;
}

export default function RuleForm({
    mode,
    rule,
    options,
    onClose,
    onSuccess,
}: Props) {
    const [values, setValues] = useState<RulePayload>(
        () => getRuleInitialValues(rule ?? undefined),
    );

    const [errors, setErrors] = useState<Record<string, string>>({});

    const createMutation = useCreateRule();
    const updateMutation = useUpdateRule();

    const isSaving = createMutation.isPending || updateMutation.isPending;

    useEffect(() => {
        setValues(getRuleInitialValues(rule ?? undefined));
        setErrors({});
    }, [rule]);

    const updateValues = (updates: Partial<RulePayload>) => {
        setValues((current) => ({ ...current, ...updates }));
        setErrors({});
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const validationErrors = validateRuleForm(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length) {
            toast.error("Please correct the highlighted fields.");
            return;
        }

        const payload = getRulePayload(values);

        try {
            let savedRule: Rule;

            if (mode === "edit" && rule) {
                savedRule = await updateMutation.mutateAsync({
                    id: rule.id,
                    payload,
                });
            } else {
                savedRule = await createMutation.mutateAsync(payload);
            }

            toast.success(
                mode === "edit"
                    ? "Rule updated successfully."
                    : "Rule created successfully.",
            );

            onSuccess(savedRule);
        } catch {
            toast.error(
                mode === "edit"
                    ? "Unable to update rule."
                    : "Unable to create rule.",
            );
        }
    };

    return (
        <div className="rule-form-backdrop">
            <section className="rule-form-modal">
                <header className="rule-form-header">
                    <div>
                        <span>RULE CONFIGURATION</span>
                        <h2>{mode === "edit" ? "Edit Rule" : "Create New Rule"}</h2>
                        <p>Configure eligibility conditions and recommendations.</p>
                    </div>

                    <button type="button" onClick={onClose} aria-label="Close form">
                        <X size={20} />
                    </button>
                </header>

                <form onSubmit={handleSubmit} className="rule-form-content">
                    <RuleBasicDetails
                        values={values}
                        options={options}
                        errors={errors}
                        onChange={updateValues}
                    />

                    <RuleConditions
                        values={values}
                        fields={options.fields}
                        errors={errors}
                        onChange={updateValues}
                    />

                    <RuleCriteriaPreview values={values} />

                    <section className="rule-form-section">
                        <label htmlFor="rule-recommendation">Recommendation</label>
                        <textarea
                            id="rule-recommendation"
                            rows={3}
                            value={values.recommendation}
                            onChange={(event) =>
                                updateValues({ recommendation: event.target.value })
                            }
                            placeholder="Describe the recommended next action..."
                        />
                        {errors.recommendation && (
                            <span className="field-error">{errors.recommendation}</span>
                        )}
                    </section>

                    <section className="rule-form-section">
                        <label htmlFor="rule-tags">Tags</label>
                        <input
                            id="rule-tags"
                            value={values.tags.join(", ")}
                            onChange={(event) =>
                                updateValues({
                                    tags: event.target.value
                                        .split(",")
                                        .map((tag) => tag.trim())
                                        .filter(Boolean),
                                })
                            }
                            placeholder="protection-gap, customer-value"
                        />
                        <small>Separate multiple tags with commas.</small>
                    </section>

                    <footer className="rule-form-footer">
                        <button
                            type="button"
                            className="rules-secondary-button"
                            onClick={onClose}
                            disabled={isSaving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="rules-primary-button"
                            disabled={isSaving}
                        >
                            {isSaving
                                ? "Saving..."
                                : mode === "edit"
                                    ? "Save Changes"
                                    : "Create Rule"}
                        </button>
                    </footer>
                </form>
            </section>
        </div>
    );
}
