
import { Info } from "lucide-react";

import type { RulePriority, RulePriorityOption } from "../../types/rules.types";
import "./rule.score.css";

interface Props {
    priority: RulePriority | null;
    priorities: RulePriorityOption[];
}

export default function RuleScore({ priority, priorities }: Props) {
    const score = priorities.find((item) => item.value === priority)?.score;

    return (
        <div className="rule-score-display">
            <div>
                <span>Calculated Rule Score</span>
                <strong>{score ?? "—"}</strong>
            </div>
            <Info size={15} />
            <small>Score is derived from backend priority configuration.</small>
        </div>
    );
}
