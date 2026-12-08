import "./PageHeader.css";

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: React.ReactNode;
}

export function PageHeader({
    title,
    description,
    actions,
}: PageHeaderProps) {
    return (
        <div className="page-header">
            <div className="page-header-content">
                <h1>{title}</h1>

                {description && <p>{description}</p>}
            </div>

            {actions && <div className="page-header-actions">{actions}</div>}
        </div>
    );
}