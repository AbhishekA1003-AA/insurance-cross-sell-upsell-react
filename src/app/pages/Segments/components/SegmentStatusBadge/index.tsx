
import "./segment.status.badge.css";

interface Props {
    status?: string;
}

export default function SegmentStatusBadge({ status = "unknown" }: Props) {
    const normalized = status.toLowerCase();

    return (
        <span className={`segment-status-badge segment-status-badge--${normalized}`}>
            {status}
        </span>
    );
}
