
import "./segment.filters.css";

interface Props {
    status: string;
    onStatusChange: (status: string) => void;
    onReset: () => void;
}

export default function SegmentFilters({
    status,
    onStatusChange,
    onReset,
}: Props) {
    return (
        <div className="segment-filters">
            <select
                value={status}
                onChange={(event) => onStatusChange(event.target.value)}
                aria-label="Filter by status"
            >
                <option value="all">All statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="draft">Draft</option>
            </select>

            <button type="button" onClick={onReset}>
                Reset filters
            </button>
        </div>
    );
}
