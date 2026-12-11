
import { Link } from "react-router-dom";

import type { Segment } from "../../types/segments.types.js";

import "./segment.actions.css";

interface Props {
    segment: Segment;
}

export default function SegmentActions({ segment }: Props) {
    return (
        <div className="segment-actions">
            <Link to={`/segments/${encodeURIComponent(segment.id)}`}>
                View details
            </Link>

            <Link
                to={`/segments/${encodeURIComponent(segment.id)}/customers`}
            >
                View customers
            </Link>
        </div>
    );
}
