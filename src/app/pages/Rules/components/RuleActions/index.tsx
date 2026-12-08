
import { useState } from "react";
import { Power, PowerOff } from "lucide-react";
import { toast } from "react-hot-toast";

import type { Rule } from "../../types/rules.types";
import { useUpdateRule } from "../../hooks/useRules";
import { getRuleInitialValues } from "../../utils/rules.utils";
import "./rule.actions.css";

interface Props {
    rule: Rule;
    onUpdated?: (rule: Rule) => void;
}

export default function RuleActions({ rule, onUpdated }: Props) {
    const [busy, setBusy] = useState(false);
    const updateMutation = useUpdateRule();

    const toggleStatus = async () => {
        if (rule.ruleType === "mandatory_gate") {
            toast.error("Mandatory gate status must follow the gate governance process.");
            return;
        }

        const nextStatus = rule.status === "Enabled" ? "Disabled" : "Enabled";

        try {
            setBusy(true);

            const current = getRuleInitialValues(rule);

            const updated = await updateMutation.mutateAsync({
                id: rule.id,
                payload: {
                    ...current,
                    status: nextStatus,
                },
            });

            onUpdated?.(updated);
            toast.success(`Rule ${nextStatus.toLowerCase()} successfully.`);
        } catch {
            toast.error("Unable to update rule status.");
        } finally {
            setBusy(false);
        }
    };

    return (
        <button
            type="button"
            className="rules-secondary-button"
            disabled={busy || !rule.isEditable}
            onClick={toggleStatus}
        >
            {rule.status === "Enabled"
                ? <PowerOff size={15} />
                : <Power size={15} />}
            {busy
                ? "Updating..."
                : rule.status === "Enabled"
                    ? "Disable Rule"
                    : "Enable Rule"}
        </button>
    );
}
