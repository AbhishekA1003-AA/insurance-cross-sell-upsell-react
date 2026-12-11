import { Link, useParams } from "react-router-dom";
import { useSegmentDetails } from "@/app/pages/Segments/hooks/useSegmentDetails.js";
import SegmentOverview from "@/app/pages/Segments/components/SegmentOverview";
import SegmentDefinition from "@/app/pages/Segments/components/SegmentDefinition";
import SegmentInsights from "@/app/pages/Segments/components/SegmentInsights";
import SegmentHistory from "@/app/pages/Segments/components/SegmentHistory";

import "./segment.details.css";

export default function SegmentDetailsPage() {
    const { id } = useParams<{ id: string }>();

    const {
        segment,
        insights,
        history,
        isLoading,
        isError,
        error,
        refetch,
    } = useSegmentDetails(id);

    if (!id) {
        return (
            <main className="segment-details-page">
                <div className="segment-details-state">
                    <h2>Invalid segment</h2>
                    <p>No segment identifier was provided.</p>
                    <Link to="/segments">Back to Segments</Link>
                </div>
            </main>
        );
    }

    if (isLoading) {
        return (
            <main className="segment-details-page">
                <div className="segment-details-state">
                    <div className="segment-details-spinner" />
                    <p>Loading segment details...</p>
                </div>
            </main>
        );
    }

    if (isError || !segment) {
        return (
            <main className="segment-details-page">
                <div className="segment-details-state">
                    <h2>Unable to load segment</h2>
                    <p>
                        {error instanceof Error
                            ? error.message
                            : "The segment could not be loaded."}
                    </p>

                    <div className="segment-details-state__actions">
                        <button type="button" onClick={() => void refetch()}>
                            Retry
                        </button>

                        <Link to="/segments">Back to Segments</Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="segment-details-page">
            <div className="segment-details-breadcrumb">
                <Link to="/segments">Segments</Link>
                <span>/</span>
                <span>{segment.name}</span>
            </div>

            <header className="segment-details-header">
                <div>
                    <div className="segment-details-header__title">
                        <h1>{segment.name}</h1>
                        <span
                            className={`segment-details-status segment-details-status--${String(
                                segment.status,
                            ).toLowerCase()}`}
                        >
                            {segment.status}
                        </span>
                    </div>

                    <p>{segment.description || "No description available."}</p>

                    <span className="segment-details-code">
                        Segment {segment.code}
                    </span>
                </div>

                <div className="segment-details-header__actions">
                    <Link
                        to={`/segments/${encodeURIComponent(segment.id)}/customers`}
                        className="segment-details-primary-button"
                    >
                        View Customers
                    </Link>

                    <button
                        type="button"
                        onClick={() => void refetch()}
                        className="segment-details-secondary-button"
                    >
                        Refresh
                    </button>
                </div>
            </header>

            <div className="segment-details-content">
                <SegmentOverview segment={segment} />

                <SegmentDefinition segment={segment} />

                <SegmentInsights insights={insights} />

                <SegmentHistory history={history} />
            </div>
        </main>
    );
}
