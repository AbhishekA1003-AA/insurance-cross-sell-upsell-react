
import { useState } from "react";
import { Power, PowerOff } from "lucide-react";
import { toast } from "react-hot-toast";

import type { Rule } from "../../types/rules.types";
import { useUpdateRuleStatus } from "../../hooks/useRules";
import "./rule.actions.css";

interface Props {
    rule: Rule;
    onUpdated?: (rule: Rule) => void;
}

export default function RuleActions({ rule, onUpdated }: Props) {
    const [busy, setBusy] = useState(false);
    const updateStatusMutation = useUpdateRuleStatus();

    const isEnabled = rule.status === "Enabled";
    const isBusy = busy || updateStatusMutation.isPending;

    const toggleStatus = async () => {
        if (isBusy || !rule.isEditable) return;

        const nextStatus = isEnabled ? "Disabled" : "Enabled";

        try {
            setBusy(true);

            const updated = await updateStatusMutation.mutateAsync({
                id: rule.id,
                status: nextStatus,
            });

            onUpdated?.(updated);

            toast.success(
                `Rule ${nextStatus.toLowerCase()} successfully.`,
            );
        } catch {
            toast.error("Unable to update rule status.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <button
            type="button"
            className={`rule-action-button ${isEnabled ? "disable" : "enable"} ${isBusy ? "is-loading" : ""}`}
            disabled={isBusy || !rule.isEditable}
            onClick={toggleStatus}
            aria-busy={isBusy}
        >
            {isEnabled ? (
                <PowerOff size={15} />
            ) : (
                <Power size={15} />
            )}

            <span>
                {isEnabled ? "Disable Rule" : "Enable Rule"}
            </span>
        </button>
    );
}
