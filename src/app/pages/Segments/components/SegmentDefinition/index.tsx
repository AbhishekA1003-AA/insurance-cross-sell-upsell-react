
import type { SegmentDetails } from "../../types/segments.types.js";

import "./segment.definition.css";

interface Props {
    segment: SegmentDetails;
}

export default function SegmentDefinition({ segment }: Props) {
    return (
        <section className="segment-definition">
            <div className="segment-section-heading">
                <div>
                    <h2>Segment Definition</h2>
                    <p>Basic information about the segment.</p>
                </div>
            </div>

            <div className="segment-definition__content">
                <div className="segment-definition__item">
                    <span>Segment Name</span>
                    <strong>{segment.name}</strong>
                </div>

                <div className="segment-definition__item">
                    <span>Segment ID</span>
                    <strong>{segment.id}</strong>
                </div>

                <div className="segment-definition__item">
                    <span>Category Code</span>
                    <strong>{segment.code}</strong>
                </div>

                <div className="segment-definition__item">
                    <span>Status</span>
                    <strong>{segment.status}</strong>
                </div>

                <div className="segment-definition__description">
                    <span>Description</span>
                    <p>
                        {segment.description ||
                            "No description has been added for this segment."}
                    </p>
                </div>
            </div>
        </section>
    );
}
