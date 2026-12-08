
import { FolderTree, Layers3 } from "lucide-react";

import type { RuleCategoryOption } from "../../types/rules.types";

import "./rule.category.tree.css";

interface Props {
    categories: RuleCategoryOption[];
    selectedCategory: string;
    onSelect: (category: string) => void;
}

export default function RuleCategoryTree({
    categories,
    selectedCategory,
    onSelect,
}: Props) {
    return (
        <aside className="rule-category-tree">
            <div className="category-tree-heading">
                <FolderTree size={17} />
                <span>Rule Categories</span>
            </div>

            <button
                type="button"
                className={`category-tree-item ${!selectedCategory ? "active" : ""}`}
                onClick={() => onSelect("")}
            >
                <Layers3 size={16} />
                <span>All Categories</span>
            </button>

            {categories.map((category) => (
                <button
                    type="button"
                    key={category.value}
                    className={`category-tree-item ${selectedCategory === category.value ? "active" : ""
                        }`}
                    onClick={() => onSelect(category.value)}
                    title={category.description}
                >
                    <FolderTree size={16} />
                    <span>{category.label}</span>
                </button>
            ))}
        </aside>
    );
}
