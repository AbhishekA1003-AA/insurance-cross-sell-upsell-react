import type { SegmentDetails } from "../../types/segments.types.js";
import { formatSegmentCount, formatSegmentStatus } from "../../utils/segment.utils.js";

import "./segment.overview.css";

interface Props {
    segment: SegmentDetails;
}

export default function SegmentOverview({ segment }: Props) {
    return (
        <section className="segment-overview">
            <div className="segment-section-heading">
                <div>
                    <h2>Overview</h2>
                    <p>Summary of this customer segment.</p>
                </div>
            </div>

            <div className="segment-overview__grid">
                <article className="segment-overview__card">
                    <span className="segment-overview__label">Total Customers</span>
                    <strong className="segment-overview__value">{formatSegmentCount(segment.customerCount)}</strong>
                    <span className="segment-overview__hint">Customers matching this segment</span>
                </article>
                <article className="segment-overview__card">
                    <span className="segment-overview__label">Segment Code</span>
                    <strong className="segment-overview__value">{segment.code || "—"}</strong>
                    <span className="segment-overview__hint">Category identifier</span>
                </article>
                <article className="segment-overview__card">
                    <span className="segment-overview__label">Status</span>
                    <strong className="segment-overview__value segment-overview__value--status">{formatSegmentStatus(segment.status)}</strong>
                    <span className="segment-overview__hint">Current segment status, when supplied by API</span>
                </article>
            </div>
        </section>
    );
}
