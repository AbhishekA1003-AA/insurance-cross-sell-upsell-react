
import SegmentSearch from "../SegmentSearch/index.js";
import SegmentFilters from "../SegmentFilters/index.js";

import "./segment.toolbar.css";

interface Props {
    search: string;
    onSearchChange: (value: string) => void;
    status: string;
    onStatusChange: (value: string) => void;
    onReset: () => void;
    onCreate?: () => void;
    createDisabled?: boolean;
}

export default function SegmentToolbar({
    search,
    onSearchChange,
    status,
    onStatusChange,
    onReset,
    onCreate,
    createDisabled = false,
}: Props) {
    return (
        <div className="segment-toolbar">
            <div className="segment-toolbar__filters">
                <SegmentSearch
                    value={search}
                    onChange={onSearchChange}
                />

                <SegmentFilters
                    status={status}
                    onStatusChange={onStatusChange}
                    onReset={onReset}
                />
            </div>

            <button
                type="button"
                className="segment-toolbar__create"
                onClick={onCreate}
                disabled={createDisabled || !onCreate}
                title={
                    createDisabled
                        ? "Segment creation API is not available yet"
                        : "Create segment"
                }
            >
                + Create Segment
            </button>
        </div>
    );
}
