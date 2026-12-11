
import type { Segment } from "../../types/segments.types.js";
import SegmentTableRow from "../SegmentTableRow/index.js";

import "./segment.table.css";

interface Props {
    segments: Segment[];
}

export default function SegmentTable({ segments }: Props) {
    return (
        <div className="segment-table-wrapper">
            <table className="segment-table">
                <thead>
                    <tr>
                        <th>Segment</th>
                        <th>Code</th>
                        <th>Customers</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {segments.map((segment) => (
                        <SegmentTableRow
                            key={segment.id}
                            segment={segment}
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
