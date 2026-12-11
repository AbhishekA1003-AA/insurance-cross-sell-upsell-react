import type { SegmentStats as SegmentStatsType } from "../../types/segments.types.js";

import "./segment.stats.css";

interface Props {
    stats?: SegmentStatsType;
}

function formatNumber(value: unknown): string {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return "—";
    }

    return value.toLocaleString("en-IN");
}

export default function SegmentStats({ stats }: Props) {
    const items = [
        {
            label: "Total Segments",
            value: formatNumber(stats?.totalSegments),
            subtitle: "Across all categories",
            icon: "▦",
            color: "blue",
        },
        {
            label: "Active Segments",
            value: formatNumber(stats?.activeSegments),
            subtitle: "Used in evaluation & targeting",
            icon: "✓",
            color: "green",
        },
        {
            label: "Customers in Segments",
            value: formatNumber(stats?.totalCustomers),
            subtitle:
                typeof stats?.customerPercentage === "number"
                    ? `${stats.customerPercentage}% of total customers`
                    : "Customers matching segments",
            icon: "♙",
            color: "purple",
        },
        {
            label: "Avg. Segment Size",
            value: formatNumber(stats?.averageCustomersPerSegment),
            subtitle: "Customers per segment",
            icon: "⌁",
            color: "orange",
        },
    ];

    return (
        <section className="segment-stats">
            {items.map((item) => (
                <article className="segment-stats__card" key={item.label}>
                    <div className={`segment-stats__icon segment-stats__icon--${item.color}`}>
                        {item.icon}
                    </div>

                    <div className="segment-stats__content">
                        <span>{item.label}</span>
                        <strong>{item.value}</strong>
                        <small>{item.subtitle}</small>
                    </div>
                </article>
            ))}
        </section>
    );
}