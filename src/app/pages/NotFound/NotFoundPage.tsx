import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

import "./NotFoundPage.css";

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <span className="not-found-code">404</span>

                <h1>Page not found</h1>

                <p>
                    The page you are looking for does not exist or may have been moved.
                </p>

                <div className="not-found-actions">
                    <button
                        type="button"
                        className="not-found-primary"
                        onClick={() => navigate("/")}
                    >
                        <Home size={16} />
                        Go to Dashboard
                    </button>

                    <button
                        type="button"
                        className="not-found-secondary"
                        onClick={() => navigate(-1)}
                    >
                        <ArrowLeft size={16} />
                        Go Back
                    </button>
                </div>
            </div>
        </div>
    );
}