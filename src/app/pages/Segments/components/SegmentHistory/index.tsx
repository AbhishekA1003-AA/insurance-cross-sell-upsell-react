
import type { SegmentHistoryItem } from "../../types/segments.types.js";

import "./segment.history.css";

interface Props {
    history: SegmentHistoryItem[];
}

function getHistoryTitle(item: SegmentHistoryItem): string {
    const value =
        item.title ??
        item.name ??
        item.action ??
        item.event ??
        item.description;

    return value === undefined ? "History entry" : String(value);
}

function getHistoryDate(item: SegmentHistoryItem): string {
    const value =
        item.date ??
        item.createdAt ??
        item.created_at ??
        item.timestamp;

    if (!value) return "Date unavailable";

    const date = new Date(String(value));

    if (Number.isNaN(date.getTime())) {
        return String(value);
    }

    return date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

export default function SegmentHistory({ history }: Props) {
    const historyItems = Array.isArray(history) ? history : [];

    return (
        <section className="segment-history">
            <div className="segment-section-heading">
                <div>
                    <h2>Segment History</h2>
                    <p>Historical activity recorded for this segment.</p>
                </div>
            </div>

            {historyItems.length === 0 ? (
                <div className="segment-history__empty">
                    <p>No history available yet.</p>
                </div>
            ) : (
                <div className="segment-history__list">
                    {historyItems.map((item, index) => (
                        <article
                            className="segment-history__item"
                            key={
                                String(item.id ?? item.historyId ?? index)
                            }
                        >
                            <div className="segment-history__marker" />

                            <div className="segment-history__body">
                                <div className="segment-history__top">
                                    <strong>
                                        {getHistoryTitle(item)}
                                    </strong>

                                    <time>
                                        {getHistoryDate(item)}
                                    </time>
                                </div>

                                {item.description && item.description !== getHistoryTitle(item) ? (
                                    <p>{String(item.description)}</p>
                                ) : null}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}
