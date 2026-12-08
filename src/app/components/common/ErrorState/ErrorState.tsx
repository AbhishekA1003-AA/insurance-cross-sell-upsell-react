import "./ErrorState.css";

interface ErrorStateProps {
    title?: string;
    message?: string;
    onRetry?: () => void;
}

export function ErrorState({
    title = "Something went wrong",
    message = "We could not load the requested data.",
    onRetry,
}: ErrorStateProps) {
    return (
        <div className="error-state">
            <div className="error-state-icon">!</div>

            <h3>{title}</h3>
            <p>{message}</p>

            {onRetry && (
                <button
                    type="button"
                    className="error-state-retry"
                    onClick={onRetry}
                >
                    Try Again
                </button>
            )}
        </div>
    );
}