
import "./segment.empty.css";

interface Props {
    title?: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
}

export default function SegmentEmptyState({
    title = "No segments found",
    description = "There are no segments matching your current filters.",
    actionLabel = "Clear filters",
    onAction,
}: Props) {
    return (
        <div className="segment-empty-state">
            <div className="segment-empty-state__icon" aria-hidden="true">
                ◇
            </div>

            <h3>{title}</h3>
            <p>{description}</p>

            {onAction && (
                <button type="button" onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
