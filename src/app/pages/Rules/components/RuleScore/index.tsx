
import { Activity, LockKeyhole, TrendingUp } from "lucide-react";

import type {
    RuleBuilderOptions,
    RulePayload,
} from "../../types/rules.types";

interface Props {
    priority: RulePayload["priority"];
    priorities: RuleBuilderOptions["priorities"];
}

export default function RuleScore({
    priority,
    priorities,
}: Props) {
    const selectedPriority = priorities.find(
        (item) => item.value === priority,
    );

    const score = selectedPriority?.score ?? null;

    return (
        <section className="calculated-score-card">
            <div className="calculated-score-header">
                <div className="calculated-score-title">
                    <div className="calculated-score-icon">
                        <TrendingUp size={18} />
                    </div>

                    <div>
                        <h4>Calculated Rule Score</h4>
                        <p>Business priority assessment</p>
                    </div>
                </div>

                <span className="calculated-score-badge">
                    <Activity size={12} />
                    Auto-calculated
                </span>
            </div>

            <div className="calculated-score-body">
                <div className="calculated-score-main">
                    <span className="calculated-score-caption">
                        RULE SCORE
                    </span>

                    <div className="calculated-score-number">
                        {score ?? "—"}
                        {score !== null && (
                            <span>/ 100</span>
                        )}
                    </div>
                </div>

                <div className="calculated-score-divider" />

                <div className="calculated-score-priority">
                    <span>Selected Priority</span>

                    <strong>
                        {selectedPriority?.label ?? "Not selected"}
                    </strong>
                </div>
            </div>

            <div className="calculated-score-footer">
                <LockKeyhole size={13} />
                <span>
                    Score is derived from backend priority configuration
                    and cannot be edited manually.
                </span>
            </div>
        </section>
    );
}
