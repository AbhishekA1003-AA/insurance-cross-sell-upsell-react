
import { Link } from "react-router-dom";

import type { Segment } from "../../types/segments.types.js";
import SegmentStatusBadge from "../SegmentStatusBadge/index.js";

import "./segment.category.css";

interface Props {
    segment: Segment;
}

export default function SegmentCategory({ segment }: Props) {
    return (
        <article className="segment-category">
            <div className="segment-category__top">
                <span className="segment-category__code">
                    {segment.code}
                </span>
                <SegmentStatusBadge status={segment.status} />
            </div>

            <h3>{segment.name}</h3>

            <p>
                {segment.description || "No description available."}
            </p>

            <div className="segment-category__footer">
                <div>
                    <strong>
                        {segment.customerCount.toLocaleString("en-IN")}
                    </strong>
                    <span>Customers</span>
                </div>

                <Link to={`/segments/${encodeURIComponent(segment.id)}`}>
                    View details
                    <span aria-hidden="true"> →</span>
                </Link>
            </div>
        </article>
    );
}
