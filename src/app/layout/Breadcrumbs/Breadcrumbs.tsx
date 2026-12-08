import { Link, useLocation } from "react-router-dom";

import "./Breadcrumbs.css";

const labelMap: Record<string, string> = {
    customers: "Customers",
    segments: "Segments",
    rules: "Rules",
    eligibility: "Eligibility",
    settings: "Settings",
};

export function Breadcrumbs() {
    const location = useLocation();

    const segments = location.pathname
        .split("/")
        .filter(Boolean);

    return (
        <nav className="breadcrumbs">
            <Link to="/">Dashboard</Link>

            {segments.map((segment, index) => {
                const isLast = index === segments.length - 1;
                const label = labelMap[segment] ?? segment;

                const path = `/${segments.slice(0, index + 1).join("/")}`;

                return (
                    <span key={path} className="breadcrumb-item">
                        <span className="breadcrumb-separator">/</span>

                        {isLast ? (
                            <span className="breadcrumb-current">{label}</span>
                        ) : (
                            <Link to={path}>{label}</Link>
                        )}
                    </span>
                );
            })}
        </nav>
    );
}