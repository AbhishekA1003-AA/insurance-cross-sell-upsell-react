
import { RotateCcw, Search } from "lucide-react";

import type {
    RuleBuilderOptions,
    RuleFilters as Filters,
} from "../../types/rules.types";

import "./rule.filters.css";

interface Props {
    filters: Filters;
    options: RuleBuilderOptions;
    onChange: (updates: Partial<Filters>) => void;
    onReset: () => void;
}

export default function RulesFilters({
    filters,
    options,
    onChange,
    onReset,
}: Props) {
    return (
        <section className="rules-filters" id="rules-filters">
            <div className="rules-search">
                <Search size={17} />
                <input
                    value={filters.search ?? ""}
                    onChange={(event) => onChange({ search: event.target.value })}
                    placeholder="Search by rule name, ID or description..."
                />
            </div>

            <select
                aria-label="Classification"
                value={filters.classification ?? ""}
                onChange={(event) =>
                    onChange({
                        classification: event.target.value
                            ? event.target.value as Filters["classification"]
                            : null,
                    })
                }
            >
                <option value="">All Classifications</option>
                <option value="cross_sell">Cross-sell</option>
                <option value="upsell">Upsell</option>
            </select>

            <select
                aria-label="Priority"
                value={filters.priority ?? ""}
                onChange={(event) =>
                    onChange({
                        priority: (event.target.value || undefined) as Filters["priority"],
                    })
                }
            >
                <option value="">All Priorities</option>
                {options.priorities.map((item) => (
                    <option value={item.value} key={item.value}>
                        {item.label}
                    </option>
                ))}
            </select>

            <select
                aria-label="Status"
                value={filters.status ?? ""}
                onChange={(event) =>
                    onChange({
                        status: (event.target.value || undefined) as Filters["status"],
                    })
                }
            >
                <option value="">All Statuses</option>
                {options.statuses.map((status) => (
                    <option value={status} key={status}>{status}</option>
                ))}
            </select>

            <select
                aria-label="Product"
                value={filters.productType ?? ""}
                onChange={(event) => onChange({ productType: event.target.value })}
            >
                <option value="">All Products</option>
                {options.products.map((product) => (
                    <option value={product.value} key={product.value}>
                        {product.label}
                    </option>
                ))}
            </select>

            <button
                type="button"
                className="rules-reset-button"
                onClick={onReset}
                title="Reset filters"
            >
                <RotateCcw size={16} />
                Reset
            </button>
        </section>
    );
}
