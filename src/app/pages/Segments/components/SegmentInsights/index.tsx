import type { SegmentInsight } from "../../types/segments.types.js";

import "./segment.insights.css";

interface Props {
    insights?: SegmentInsight[] | Record<string, unknown>;
}

function formatLabel(value: string): string {
    return value
        .replace(/([A-Z])/g, " $1")
        .replace(/[_-]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatValue(value: unknown): string {
    if (value === null || value === undefined || value === "") {
        return "—";
    }

    if (typeof value === "number") {
        return value.toLocaleString("en-IN");
    }

    if (typeof value === "boolean") {
        return value ? "Yes" : "No";
    }

    return String(value);
}

export default function SegmentInsights({ insights }: Props) {
    const entries: [string, unknown][] = Array.isArray(insights)
        ? insights.flatMap((item, index) => {
              const record = item as Record<string, unknown>;
              const label =
                  String(record.label ?? record.name ?? record.title ?? `Insight ${index + 1}`);
              const value =
                  record.value ?? record.score ?? record.count ?? record.percentage;

              return value === undefined ? [[label, record]] : [[label, value]];
          })
        : Object.entries(insights ?? {});

    return (
        <section className="segment-insights">
            <div className="segment-insights__heading">
                <div>
                    <h3>Segment Insights</h3>
                    <p>Performance indicators returned by the insights API.</p>
                </div>
            </div>

            {entries.length === 0 ? (
                <div className="segment-insights__empty">
                    No insights available for this segment.
                </div>
            ) : (
                <div className="segment-insights__list">
                    {entries.map(([key, value]) => {
                        const numericValue =
                            typeof value === "number" &&
                            Number.isFinite(value)
                                ? value
                                : null;

                        const progress =
                            numericValue === null
                                ? null
                                : Math.max(0, Math.min(100, numericValue));

                        return (
                            <article className="segment-insights__item" key={key}>
                                <div className="segment-insights__metric">
                                    <span>{formatLabel(key)}</span>
                                    <strong>{formatValue(value)}</strong>
                                </div>

                                {progress !== null && (
                                    <div
                                        className="segment-insights__track"
                                        role="progressbar"
                                        aria-valuenow={progress}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                    >
                                        <span
                                            style={{
                                                width: `${progress}%`,
                                            }}
                                        />
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}