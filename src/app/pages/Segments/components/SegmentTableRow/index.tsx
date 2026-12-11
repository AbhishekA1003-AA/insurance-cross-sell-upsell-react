
import { Link } from "react-router-dom";

import type { Segment } from "../../types/segments.types.js";
import SegmentStatusBadge from "../SegmentStatusBadge/index.js";

import "./segment.table.row.css";

interface Props {
    segment: Segment;
}

export default function SegmentTableRow({ segment }: Props) {
    return (
        <tr className="segment-table-row">
            <td>
                <div className="segment-table-row__name">
                    <strong>{segment.name}</strong>
                    <span>{segment.description || "No description"}</span>
                </div>
            </td>

            <td>{segment.code}</td>

            <td>
                {segment.customerCount.toLocaleString("en-IN")}
            </td>

            <td>
                <SegmentStatusBadge status={segment.status} />
            </td>

            <td>
                <Link to={`/segments/${encodeURIComponent(segment.id)}`}>
                    View details
                </Link>
            </td>
        </tr>
    );
}
