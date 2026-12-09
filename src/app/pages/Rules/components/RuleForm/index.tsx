
import { useEffect, useState } from "react";
import { AlertTriangle, X } from "lucide-react";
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

    const [initialValues, setInitialValues] = useState<RulePayload>(
        () => getRuleInitialValues(rule ?? undefined),
    );

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [tagInput, setTagInput] = useState("");
    const [showDiscardDialog, setShowDiscardDialog] = useState(false);

    const createMutation = useCreateRule();
    const updateMutation = useUpdateRule();

    const isSaving = createMutation.isPending || updateMutation.isPending;

    const isDirty =
        JSON.stringify(values) !== JSON.stringify(initialValues);

    useEffect(() => {
        const nextValues = getRuleInitialValues(rule ?? undefined);

        setValues(nextValues);
        setInitialValues(nextValues);
        setErrors({});
        setTagInput("");
        setShowDiscardDialog(false);
    }, [rule]);

    const updateValues = (updates: Partial<RulePayload>) => {
        setValues((current) => ({ ...current, ...updates }));
        setErrors({});
    };

    const addTag = () => {
        const tag = tagInput.trim().replace(/,$/, "").trim();

        if (!tag) {
            setTagInput("");
            return;
        }

        const alreadyExists = values.tags.some(
            (existingTag) => existingTag.toLowerCase() === tag.toLowerCase(),
        );

        if (!alreadyExists) {
            updateValues({
                tags: [...values.tags, tag],
            });
        }

        setTagInput("");
    };

    const removeTag = (tagToRemove: string) => {
        updateValues({
            tags: values.tags.filter((tag) => tag !== tagToRemove),
        });
    };

    const handleTagKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>,
    ) => {
        if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addTag();
            return;
        }

        if (
            event.key === "Backspace" &&
            !tagInput &&
            values.tags.length > 0
        ) {
            removeTag(values.tags[values.tags.length - 1]);
        }
    };

    const requestClose = () => {
        if (isSaving) return;

        if (isDirty || tagInput.trim()) {
            setShowDiscardDialog(true);
            return;
        }

        onClose();
    };

    const discardChanges = () => {
        setShowDiscardDialog(false);
        onClose();
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Include any tag currently being typed before saving.
        const pendingTag = tagInput.trim().replace(/,$/, "").trim();

        const finalValues: RulePayload = pendingTag &&
            !values.tags.some(
                (tag) => tag.toLowerCase() === pendingTag.toLowerCase(),
            )
            ? {
                ...values,
                tags: [...values.tags, pendingTag],
            }
            : values;

        const validationErrors = validateRuleForm(finalValues);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length) {
            toast.error("Please correct the highlighted fields.");
            return;
        }

        const payload = getRulePayload(finalValues);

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
        <div
            className="rule-form-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    requestClose();
                }
            }}
        >
            <section
                className="rule-form-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="rule-form-title"
            >
                <header className="rule-form-header">
                    <div>
                        <span>RULE CONFIGURATION</span>
                        <h2 id="rule-form-title">
                            {mode === "edit" ? "Edit Rule" : "Create New Rule"}
                        </h2>
                        <p>
                            Configure eligibility conditions and business
                            recommendations.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={requestClose}
                        aria-label="Close form"
                        disabled={isSaving}
                    >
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

                    {/* Business Recommendation */}
                    <section className="rule-form-section">
                        <div className="form-section-heading">
                            <span>03</span>
                            <div>
                                <h3>Business Recommendation</h3>
                                <p>
                                    Describe the recommended action when a
                                    customer qualifies under this rule.
                                </p>
                            </div>
                        </div>

                        <div className="form-field">
                            <label htmlFor="rule-recommendation">
                                Recommendation
                            </label>

                            <textarea
                                id="rule-recommendation"
                                rows={4}
                                value={values.recommendation}
                                onChange={(event) =>
                                    updateValues({
                                        recommendation: event.target.value,
                                    })
                                }
                                placeholder="Example: Recommend suitable additional protection based on the customer's existing coverage and identified protection gap."
                            />

                            {errors.recommendation && (
                                <span className="field-error">
                                    {errors.recommendation}
                                </span>
                            )}
                        </div>
                    </section>

                    {/* Tags */}
                    <section className="rule-form-section">
                        <div className="form-section-heading">
                            <span>04</span>
                            <div>
                                <h3>Tags</h3>
                                <p>
                                    Add keywords to help identify and organise
                                    this rule.
                                </p>
                            </div>
                        </div>

                        <div className="rule-tag-input-container">
                            <div className="rule-tag-list">
                                {values.tags.map((tag) => (
                                    <span className="rule-tag-chip" key={tag}>
                                        {tag}

                                        <button
                                            type="button"
                                            aria-label={`Remove ${tag}`}
                                            onClick={() => removeTag(tag)}
                                            disabled={isSaving}
                                        >
                                            <X size={13} />
                                        </button>
                                    </span>
                                ))}
                            </div>

                            <input
                                id="rule-tags"
                                type="text"
                                value={tagInput}
                                onChange={(event) =>
                                    setTagInput(event.target.value)
                                }
                                onKeyDown={handleTagKeyDown}
                                onBlur={() => {
                                    if (tagInput.trim()) addTag();
                                }}
                                placeholder={
                                    values.tags.length
                                        ? "Add another tag..."
                                        : "Type a tag and press Enter"
                                }
                                disabled={isSaving}
                            />
                        </div>

                        <small className="rule-tag-hint">
                            Press Enter to add a tag. Select × to remove it.
                        </small>
                    </section>

                    <footer className="rule-form-footer">
                        <button
                            type="button"
                            className="rules-secondary-button"
                            onClick={requestClose}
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

            {/* Unsaved Changes Confirmation */}
            {showDiscardDialog && (
                <div
                    className="rule-discard-backdrop"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setShowDiscardDialog(false);
                        }
                    }}
                >
                    <section
                        className="rule-discard-dialog"
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="discard-dialog-title"
                    >
                        <div className="rule-discard-icon">
                            <AlertTriangle size={22} />
                        </div>

                        <h3 id="discard-dialog-title">
                            Unsaved Changes
                        </h3>

                        <p>
                            You have unsaved changes. Are you sure you want
                            to leave? Your changes will be lost.
                        </p>

                        <div className="rule-discard-actions">
                            <button
                                type="button"
                                className="rules-secondary-button"
                                onClick={() =>
                                    setShowDiscardDialog(false)
                                }
                            >
                                Stay on this page
                            </button>

                            <button
                                type="button"
                                className="rules-danger-button"
                                onClick={discardChanges}
                            >
                                Discard Changes
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
