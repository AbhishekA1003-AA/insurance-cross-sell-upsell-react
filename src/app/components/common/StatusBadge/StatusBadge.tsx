import "./StatusBadge.css";

type StatusType =
    | "active"
    | "inactive"
    | "eligible"
    | "ineligible"
    | "success"
    | "warning"
    | "error"
    | "pending";

interface StatusBadgeProps {
    status: StatusType | string;
    label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
    const normalizedStatus = status.toLowerCase();

    return (
        <span className={`status-badge status-${normalizedStatus}`}>
            {label ?? status}
        </span>
    );
}