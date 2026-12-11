import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useSegments } from "./hooks/useSegments.js";
import { useSegmentDetails } from "./hooks/useSegmentDetails.js";
import { useSegmentCustomers } from "./hooks/useSegmentCustomers.js";

import type { Segment } from "./types/segments.types.js";

import SegmentStats from "@/app/pages/Segments/components/SegmentStats";
import SegmentStatusBadge from "@/app/pages/Segments/components/SegmentStatusBadge";
import SegmentInsights from "@/app/pages/Segments/components/SegmentInsights";
import CreateSegmentDrawer from "@/app/pages/Segments/components/CreateSegmentDrawer/index.js";

import "./segments.css";

type DetailTab = "overview" | "definition" | "customers" | "history";

function getCategory(segment: Segment): string {
    return segment.category ?? segment.categoryId ?? "uncategorised";
}

function getCategoryName(segment: Segment): string {
    return segment.categoryName ?? segment.categoryLabel ?? getCategory(segment);
}

function getLastUpdated(segment: Segment): string {
    const value = segment.updatedAt ?? segment.updated_at ?? segment.lastUpdated;

    if (!value) return "—";

    const date = new Date(String(value));

    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
}

function getCustomerPercentage(
    customerCount: number,
    totalCustomers: number,
): string {
    if (!totalCustomers || !Number.isFinite(totalCustomers)) return "—";

    return `${((customerCount / totalCustomers) * 100).toFixed(1)}%`;
}

export default function SegmentsPage() {
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const {
        segments,
        stats,
        isLoading,
        isError,
        error,
        refetch,
    } = useSegments();

    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(
        null,
    );
    const [activeTab, setActiveTab] = useState<DetailTab>("overview");
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [showFilters, setShowFilters] = useState(false);
    const [importMessage, setImportMessage] = useState("");
    const [createModalOpen, setCreateModalOpen] = useState(false);

    const selectedSegment = segments.find(
        (segment) => segment.id === selectedSegmentId,
    );

    const {
        segment: detail,
        insights,
        history,
        isLoading: detailLoading,
        isError: detailError,
    } = useSegmentDetails(selectedSegmentId ?? undefined);

    const {
        customers,
        total: customerTotal,
        isLoading: customersLoading,
    } = useSegmentCustomers(
        activeTab === "customers" ? selectedSegmentId ?? undefined : undefined,
    );

    const totalCustomers =
        typeof stats?.totalCustomers === "number"
            ? stats.totalCustomers
            : 0;

    const categories = useMemo(() => {
        const categoryMap = new Map<string, { id: string; name: string; count: number }>();

        segments.forEach((segment) => {
            const id = getCategory(segment);
            const name = getCategoryName(segment);
            const existing = categoryMap.get(id);

            if (existing) {
                existing.count += 1;
            } else {
                categoryMap.set(id, { id, name, count: 1 });
            }
        });

        return Array.from(categoryMap.values());
    }, [segments]);

    const categoryCounts = useMemo(() => {
        const counts = new Map<string, number>();

        segments.forEach((segment) => {
            const category = getCategory(segment);
            counts.set(category, (counts.get(category) ?? 0) + 1);
        });

        return counts;
    }, [segments]);

    const filteredSegments = useMemo(() => {
        const term = search.trim().toLowerCase();

        return segments.filter((segment) => {
            const matchesCategory =
                selectedCategory === "all" ||
                getCategory(segment) === selectedCategory;

            const matchesStatus =
                status === "all" ||
                String(segment.status ?? "").toLowerCase() === status;

            const matchesSearch =
                !term ||
                segment.name.toLowerCase().includes(term) ||
                String(segment.description ?? "").toLowerCase().includes(term) ||
                String(segment.code ?? "").toLowerCase().includes(term);

            return matchesCategory && matchesStatus && matchesSearch;
        });
    }, [segments, selectedCategory, status, search]);

    const handleSelectSegment = (segment: Segment) => {
        setSelectedSegmentId(segment.id);
        setActiveTab("overview");
    };

    const handleImportClick = () => {
        setImportMessage("");
        fileInputRef.current?.click();
    };

    const handleImportFile = async (
        event: React.ChangeEvent<HTMLInputElement>,
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        // The backend currently documents POST /api/segments for creating
        // one segment. It does not document a bulk-import endpoint.
        // Do not silently pretend that selecting a file imports it.
        setImportMessage(
            `${file.name} selected. A backend bulk-import endpoint is required to save imported records.`,
        );

        event.target.value = "";
    };

    if (isLoading) {
        return (
            <main className="segments-page">
                <div className="segments-state">Loading segments...</div>
            </main>
        );
    }

    if (isError) {
        return (
            <main className="segments-page">
                <div className="segments-state">
                    <h2>Unable to load segments</h2>
                    <p>
                        {error instanceof Error
                            ? error.message
                            : "Please try again."}
                    </p>
                    <button type="button" onClick={() => void refetch()}>
                        Retry
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="segments-page">
            <header className="segments-header">
                <div>
                    <h1>Segments</h1>
                    <p>
                        Define and manage customer groups for targeted
                        campaigns and evaluation.
                    </p>
                </div>

                <div className="segments-header__actions">
                    <button
                        type="button"
                        className="segments-button"
                        onClick={() => void refetch()}
                    >
                        <span>↻</span> Refresh
                    </button>

                    <button
                        type="button"
                        className="segments-button"
                        onClick={handleImportClick}
                    >
                        <span>⇩</span> Import
                    </button>

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.json"
                        hidden
                        onChange={handleImportFile}
                    />

                    <button
                        type="button"
                        className="segments-button segments-button--primary"
                        onClick={() => setCreateModalOpen(true)}
                    >
                        <span>＋</span> Create Segment
                    </button>
                </div>
            </header>

            {importMessage && (
                <div className="segments-import-message" role="status">
                    {importMessage}
                </div>
            )}

            <SegmentStats stats={stats} />

            <nav className="segments-category-tabs" aria-label="Segment categories">
                <button
                    type="button"
                    className={selectedCategory === "all" ? "active" : ""}
                    onClick={() => setSelectedCategory("all")}
                >
                    All Segments ({segments.length})
                </button>

                {categories.map((category) => (
                    <button
                        type="button"
                        key={category.id}
                        className={
                            selectedCategory === category.id ? "active" : ""
                        }
                        onClick={() => setSelectedCategory(category.id)}
                    >
                        {category.name} ({categoryCounts.get(category.id) ?? 0})
                    </button>
                ))}
            </nav>

            <section className="segments-workspace">
                <div className="segments-list-panel">
                    <div className="segments-list-panel__heading">
                        <div>
                            <h2>
                                {selectedCategory === "all"
                                    ? "Segments"
                                    : categories.find(
                                        (item) => item.id === selectedCategory,
                                    )?.name ?? "Segments"}
                                {" "}({filteredSegments.length})
                            </h2>
                        </div>

                        <div className="segments-table-tools">
                            <label className="segments-search">
                                <span>⌕</span>
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search segment by name or description..."
                                />
                            </label>

                            <button
                                type="button"
                                className={`segments-button ${showFilters ? "is-active" : ""}`}
                                onClick={() => setShowFilters((value) => !value)}
                            >
                                ⚑ Filters
                            </button>
                        </div>
                    </div>

                    {showFilters && (
                        <div className="segments-filter-panel">
                            <label>
                                Status
                                <select
                                    value={status}
                                    onChange={(event) =>
                                        setStatus(event.target.value)
                                    }
                                >
                                    <option value="all">All statuses</option>
                                    <option value="active">Active</option>
                                    <option value="draft">Draft</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </label>

                            <button
                                type="button"
                                onClick={() => {
                                    setStatus("all");
                                    setSearch("");
                                    setSelectedCategory("all");
                                }}
                            >
                                Clear filters
                            </button>
                        </div>
                    )}

                    <div className="segments-table-wrap">
                        <table className="segments-table">
                            <thead>
                                <tr>
                                    <th className="segments-check-column">
                                        <input
                                            type="checkbox"
                                            aria-label="Select all visible segments"
                                            onChange={() => {
                                                // Bulk selection can be wired
                                                // when bulk actions are required.
                                            }}
                                        />
                                    </th>
                                    <th>Segment Name</th>
                                    <th>Category</th>
                                    <th>Customers</th>
                                    <th>% of Total</th>
                                    <th>Status</th>
                                    <th>Last Updated</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredSegments.map((item) => {
                                    const count =
                                        typeof item.customerCount === "number"
                                            ? item.customerCount
                                            : 0;

                                    return (
                                        <tr
                                            key={item.id}
                                            className={
                                                selectedSegmentId === item.id
                                                    ? "is-selected"
                                                    : ""
                                            }
                                            onClick={() =>
                                                handleSelectSegment(item)
                                            }
                                        >
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    aria-label={`Select ${item.name}`}
                                                    onClick={(event) =>
                                                        event.stopPropagation()
                                                    }
                                                />
                                            </td>

                                            <td>
                                                <button
                                                    type="button"
                                                    className="segments-name-link"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        handleSelectSegment(item);
                                                    }}
                                                >
                                                    <span className="segments-row-icon">
                                                        {item.icon ?? "◈"}
                                                    </span>
                                                    {item.name}
                                                </button>
                                            </td>

                                            <td>{getCategoryName(item)}</td>

                                            <td>
                                                <button
                                                    type="button"
                                                    className="segments-customer-link"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        setSelectedSegmentId(item.id);
                                                        setActiveTab("customers");
                                                    }}
                                                >
                                                    {count.toLocaleString("en-IN")}
                                                </button>
                                            </td>

                                            <td>
                                                {getCustomerPercentage(
                                                    count,
                                                    totalCustomers,
                                                )}
                                            </td>

                                            <td>
                                                <SegmentStatusBadge
                                                    status={item.status ?? "unknown"}
                                                />
                                            </td>

                                            <td>{getLastUpdated(item)}</td>

                                            <td>
                                                <div className="segments-row-actions">
                                                    <button
                                                        type="button"
                                                        title="View customers"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            setSelectedSegmentId(item.id);
                                                            setActiveTab("customers");
                                                        }}
                                                    >
                                                        ♙
                                                    </button>

                                                    <button
                                                        type="button"
                                                        title="Open segment details"
                                                        onClick={(event) => {
                                                            event.stopPropagation();
                                                            handleSelectSegment(item);
                                                        }}
                                                    >
                                                        ⋮
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>

                        {filteredSegments.length === 0 && (
                            <div className="segments-empty">
                                No segments match the selected filters.
                            </div>
                        )}
                    </div>

                    <footer className="segments-table-footer">
                        Showing {filteredSegments.length} of {segments.length} segments
                    </footer>
                </div>

                <aside className="segments-detail-panel">
                    {!selectedSegment ? (
                        <div className="segments-detail-empty">
                            <div>◈</div>
                            <h3>Select a segment</h3>
                            <p>
                                Select a row from the table to view its
                                overview, definition, customers and history.
                            </p>
                        </div>
                    ) : (
                        <>
                            <header className="segments-detail-header">
                                <div>
                                    <h2>
                                        {detail?.name ?? selectedSegment.name}
                                    </h2>
                                    <p>
                                        {getCategoryName(selectedSegment)}
                                        {"  |  "}
                                        Segment
                                    </p>
                                </div>

                                <div className="segments-detail-header__right">
                                    <SegmentStatusBadge
                                        status={
                                            detail?.status ??
                                            selectedSegment.status ??
                                            "unknown"
                                        }
                                    />
                                    <button
                                        type="button"
                                        aria-label="Close segment details"
                                        onClick={() =>
                                            setSelectedSegmentId(null)
                                        }
                                    >
                                        ×
                                    </button>
                                </div>
                            </header>

                            <nav className="segments-detail-tabs">
                                {(
                                    [
                                        ["overview", "Overview"],
                                        ["definition", "Definition"],
                                        ["customers", "Customers"],
                                        ["history", "Usage & History"],
                                    ] as [DetailTab, string][]
                                ).map(([key, label]) => (
                                    <button
                                        type="button"
                                        key={key}
                                        className={
                                            activeTab === key ? "active" : ""
                                        }
                                        onClick={() => setActiveTab(key)}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </nav>

                            {detailLoading ? (
                                <div className="segments-detail-content">
                                    Loading segment details...
                                </div>
                            ) : detailError ? (
                                <div className="segments-detail-content">
                                    Unable to load segment details.
                                </div>
                            ) : (
                                <div className="segments-detail-content">
                                    {activeTab === "overview" && (
                                        <>
                                            <section className="segments-detail-card">
                                                <h3>Segment Summary</h3>
                                                <dl>
                                                    <dt>Description</dt>
                                                    <dd>
                                                        {detail?.description ||
                                                            selectedSegment.description ||
                                                            "No description available."}
                                                    </dd>

                                                    <dt>Customers</dt>
                                                    <dd>
                                                        {(detail?.customerCount ??
                                                            selectedSegment.customerCount ??
                                                            0).toLocaleString("en-IN")}
                                                    </dd>

                                                    <dt>% of Total Customers</dt>
                                                    <dd>
                                                        {getCustomerPercentage(
                                                            detail?.customerCount ??
                                                            selectedSegment.customerCount ??
                                                            0,
                                                            totalCustomers,
                                                        )}
                                                    </dd>

                                                    <dt>Created On</dt>
                                                    <dd>
                                                        {detail?.createdAt
                                                            ? getLastUpdated({
                                                                ...selectedSegment,
                                                                updatedAt: detail.createdAt,
                                                            })
                                                            : "—"}
                                                    </dd>

                                                    <dt>Last Updated</dt>
                                                    <dd>
                                                        {getLastUpdated(
                                                            detail ?? selectedSegment,
                                                        )}
                                                    </dd>
                                                </dl>
                                            </section>

                                            <section className="segments-detail-card">
                                                <SegmentInsights
                                                    insights={insights}
                                                />
                                            </section>
                                        </>
                                    )}

                                    {activeTab === "definition" && (
                                        <section className="segments-detail-card">
                                            <h3>Segment Definition</h3>
                                            <dl>
                                                <dt>Segment Name</dt>
                                                <dd>{detail?.name ?? selectedSegment.name}</dd>

                                                <dt>Segment ID</dt>
                                                <dd>{selectedSegment.id}</dd>

                                                <dt>Category</dt>
                                                <dd>{getCategoryName(selectedSegment)}</dd>

                                                <dt>Description</dt>
                                                <dd>
                                                    {detail?.description ??
                                                        selectedSegment.description ??
                                                        "—"}
                                                </dd>

                                                <dt>Conditions</dt>
                                                <dd>
                                                    <pre>
                                                        {JSON.stringify(
                                                            detail?.conditions ?? {},
                                                            null,
                                                            2,
                                                        )}
                                                    </pre>
                                                </dd>
                                            </dl>
                                        </section>
                                    )}

                                    {activeTab === "customers" && (
                                        <section className="segments-detail-card">
                                            <div className="segments-detail-card__title">
                                                <h3>Customers in Segment</h3>
                                                <strong>
                                                    {customerTotal.toLocaleString("en-IN")}
                                                </strong>
                                            </div>

                                            {customersLoading ? (
                                                <p>Loading customers...</p>
                                            ) : customers.length === 0 ? (
                                                <p className="segments-muted">
                                                    No customers available for this segment.
                                                </p>
                                            ) : (
                                                <div className="segments-mini-customer-list">
                                                    {customers.map((customer, index) => {
                                                        const id = String(
                                                            customer.customer_id ??
                                                            customer.customerId ??
                                                            customer.id ??
                                                            "",
                                                        );

                                                        const name = String(
                                                            customer.name ??
                                                            customer.full_name ??
                                                            customer.customer_name ??
                                                            "Unnamed customer",
                                                        );

                                                        return (
                                                            <button
                                                                type="button"
                                                                key={id || index}
                                                                onClick={() => {
                                                                    if (id) {
                                                                        navigate(
                                                                            `/customers/${encodeURIComponent(id)}`,
                                                                        );
                                                                    }
                                                                }}
                                                            >
                                                                <span className="segments-customer-avatar">
                                                                    {name.charAt(0).toUpperCase()}
                                                                </span>
                                                                <span>
                                                                    <strong>{name}</strong>
                                                                    <small>
                                                                        {String(
                                                                            customer.email ??
                                                                            customer.email_id ??
                                                                            id,
                                                                        )}
                                                                    </small>
                                                                </span>
                                                                <span>›</span>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                className="segments-view-all"
                                                onClick={() =>
                                                    navigate(
                                                        `/segments/${encodeURIComponent(
                                                            selectedSegment.id,
                                                        )}/customers`,
                                                    )
                                                }
                                            >
                                                View all customers →
                                            </button>
                                        </section>
                                    )}

                                    {activeTab === "history" && (
                                        <section className="segments-detail-card">
                                            <h3>Usage & History</h3>

                                            <SegmentInsights
                                                insights={insights}
                                            />

                                            <div className="segments-history-list">
                                                {history.length === 0 ? (
                                                    <p className="segments-muted">
                                                        No history available yet.
                                                    </p>
                                                ) : (
                                                    history.map((entry, index) => (
                                                        <article key={String(entry.id ?? index)}>
                                                            <strong>
                                                                {String(
                                                                    entry.title ??
                                                                    entry.action ??
                                                                    entry.event ??
                                                                    "Segment activity",
                                                                )}
                                                            </strong>
                                                            <p>
                                                                {String(
                                                                    entry.description ?? "",
                                                                )}
                                                            </p>
                                                        </article>
                                                    ))
                                                )}
                                            </div>
                                        </section>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </aside>
            </section>

            <CreateSegmentDrawer
                open={createModalOpen}
                onClose={() => setCreateModalOpen(false)}
            />
        </main>
    );
}