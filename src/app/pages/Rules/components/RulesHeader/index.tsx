
import { Plus, SlidersHorizontal } from "lucide-react";
import "./rule.header.css";

interface Props {
    onCreate: () => void;
}

export default function RulesHeader({ onCreate }: Props) {
    return (
        <header className="rules-header">
            <div>
                <div className="rules-eyebrow">CUSTOMER INTELLIGENCE</div>
                <h1>Rules & Insights</h1>
                <p>Define and manage customer eligibility and product opportunity rules.</p>
            </div>

            <div className="rules-header-actions">
                <button
                    type="button"
                    className="rules-secondary-button"
                    onClick={() => document.getElementById("rules-filters")?.scrollIntoView({
                        behavior: "smooth",
                        block: "center",
                    })}
                >
                    <SlidersHorizontal size={16} />
                    Filters
                </button>

                <button
                    type="button"
                    className="rules-primary-button"
                    onClick={onCreate}
                >
                    <Plus size={17} />
                    Create Rule
                </button>
            </div>
        </header>
    );
}
