
import "./segment.search.css";

interface Props {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}

export default function SegmentSearch({
    value,
    onChange,
    placeholder = "Search segments...",
}: Props) {
    return (
        <div className="segment-search">
            <span aria-hidden="true">⌕</span>
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
            />
            {value && (
                <button
                    type="button"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    ×
                </button>
            )}
        </div>
    );
}
