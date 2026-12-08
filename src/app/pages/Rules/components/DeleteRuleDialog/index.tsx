
import { AlertTriangle, X } from "lucide-react";

import type { Rule } from "../../types/rules.types";
import "./rule.delete.css";

interface Props {
    rule: Rule;
    loading: boolean;
    onCancel: () => void;
    onConfirm: () => void;
}

export default function DeleteRuleDialog({
    rule,
    loading,
    onCancel,
    onConfirm,
}: Props) {
    return (
        <div className="delete-dialog-backdrop">
            <section
                className="delete-rule-dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-rule-title"
            >
                <button
                    type="button"
                    className="delete-dialog-close"
                    onClick={onCancel}
                    disabled={loading}
                    aria-label="Close"
                >
                    <X size={18} />
                </button>

                <div className="delete-dialog-icon">
                    <AlertTriangle size={24} />
                </div>

                <h2 id="delete-rule-title">Delete Rule?</h2>

                <p>
                    Are you sure you want to delete
                    {" "}
                    <strong>{rule.name}</strong>?
                    This action cannot be undone.
                </p>

                <div className="delete-dialog-actions">
                    <button
                        type="button"
                        className="rules-secondary-button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className="rules-danger-button"
                        onClick={onConfirm}
                        disabled={loading || !rule.isDeletable}
                    >
                        {loading ? "Deleting..." : "Delete Rule"}
                    </button>
                </div>
            </section>
        </div>
    );
}
