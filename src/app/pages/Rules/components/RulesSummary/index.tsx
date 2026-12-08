
import {
    Activity,
    CheckCircle2,
    CirclePause,
    FileEdit,
    GitBranch,
    TrendingUp,
} from "lucide-react";

import type { RuleSummary as Summary } from "../../types/rules.types";
import "./rule.summary.css";

interface Props {
    summary?: Summary;
    loading: boolean;
}

export default function RulesSummary({ summary, loading }: Props) {
    const cards = [
        {
            label: "Total Rules",
            value: summary?.total ?? 0,
            icon: GitBranch,
            color: "orange",
        },
        {
            label: "Enabled",
            value: summary?.enabled ?? 0,
            icon: CheckCircle2,
            color: "green",
        },
        {
            label: "Draft",
            value: summary?.draft ?? 0,
            icon: FileEdit,
            color: "blue",
        },
        {
            label: "Disabled",
            value: summary?.disabled ?? 0,
            icon: CirclePause,
            color: "grey",
        },
        {
            label: "Cross-sell",
            value: summary?.crossSell ?? 0,
            icon: Activity,
            color: "purple",
        },
        {
            label: "Upsell",
            value: summary?.upsell ?? 0,
            icon: TrendingUp,
            color: "teal",
        },
    ];

    return (
        <section className="rules-summary-grid">
            {cards.map((card) => {
                const Icon = card.icon;

                return (
                    <article className="rules-summary-card" key={card.label}>
                        <div className={`summary-icon ${card.color}`}>
                            <Icon size={19} />
                        </div>

                        <div>
                            <span>{card.label}</span>
                            <strong>
                                {loading ? "—" : card.value.toLocaleString("en-IN")}
                            </strong>
                        </div>
                    </article>
                );
            })}
        </section>
    );
}
