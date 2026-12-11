
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";
import { useSegmentCustomers } from "@/app/pages/Segments/hooks/useSegmentCustomers.js";
import { useSegmentDetails } from "@/app/pages/Segments/hooks/useSegmentDetails.js";
import SegmentCustomerCount from "@/app/pages/Segments/components/SegmentCustomerCount";
import SegmentCustomersTable from "@/app/pages/Segments/components/SegmentCustomersTable";
import SegmentEmptyState from "@/app/pages/Segments/components/SegmentEmptyState";

import "./segment.customers.css";

export default function SegmentCustomersPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const {
        customers,
        total,
        isLoading: customersLoading,
        isError: customersError,
        error: customersErrorMessage,
        refetch: refetchCustomers,
    } = useSegmentCustomers(id);

    const {
        segment,
        isDetailsLoading,
    } = useSegmentDetails(id);

    const filteredCustomers = useMemo(() => {
        const term = search.trim().toLowerCase();

        if (!term) return customers;

        return customers.filter((customer) => {
            return Object.values(customer).some((value) =>
                String(value ?? "").toLowerCase().includes(term),
            );
        });
    }, [customers, search]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredCustomers.length / pageSize),
    );

    const currentPage = Math.min(page, totalPages);

    const visibleCustomers = filteredCustomers.slice(
        (currentPage - 1) * pageSize,
        currentPage * pageSize,
    );

    if (!id) {
        return (
            <main className="segment-customers-page">
                <SegmentEmptyState
                    title="Invalid segment"
                    description="A segment identifier was not provided."
                />
            </main>
        );
    }

    if (customersLoading || isDetailsLoading) {
        return (
            <main className="segment-customers-page">
                <div className="segment-customers-page__state">
                    Loading customers...
                </div>
            </main>
        );
    }

    if (customersError) {
        return (
            <main className="segment-customers-page">
                <div className="segment-customers-page__state">
                    <h2>Unable to load customers</h2>
                    <p>
                        {customersErrorMessage instanceof Error
                            ? customersErrorMessage.message
                            : "Please try again."}
                    </p>
                    <button
                        type="button"
                        onClick={() => void refetchCustomers()}
                    >
                        Retry
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="segment-customers-page">
            <div className="segment-customers-page__breadcrumb">
                <Link to="/segments">Segments</Link>
                <span>/</span>
                <Link to={`/segments/${encodeURIComponent(id)}`}>
                    {segment?.name ?? id}
                </Link>
                <span>/</span>
                <span>Customers</span>
            </div>

            <header className="segment-customers-page__header">
                <div>
                    <h1>Segment Customers</h1>
                    <p>
                        {segment?.name ??
                            "Customers belonging to this segment"}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void refetchCustomers()}
                >
                    Refresh
                </button>
            </header>

            <SegmentCustomerCount count={total} />

            <section className="segment-customers-page__toolbar">
                <input
                    type="search"
                    value={search}
                    onChange={(event) => {
                        setSearch(event.target.value);
                        setPage(1);
                    }}
                    placeholder="Search customer records..."
                    aria-label="Search customers"
                />

                <span>
                    {filteredCustomers.length.toLocaleString("en-IN")} results
                </span>
            </section>

            {visibleCustomers.length > 0 ? (
                <>
                    <SegmentCustomersTable
                        customers={visibleCustomers}
                        onCustomerClick={(customerId) =>
                            navigate(
                                `/customers/${encodeURIComponent(customerId)}`,
                            )
                        }
                    />

                    <div className="segment-customers-page__pagination">
                        <span>
                            Page {currentPage} of {totalPages}
                        </span>

                        <div>
                            <button
                                type="button"
                                disabled={currentPage <= 1}
                                onClick={() =>
                                    setPage((current) =>
                                        Math.max(1, current - 1),
                                    )
                                }
                            >
                                Previous
                            </button>

                            <button
                                type="button"
                                disabled={currentPage >= totalPages}
                                onClick={() =>
                                    setPage((current) =>
                                        Math.min(totalPages, current + 1),
                                    )
                                }
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <SegmentEmptyState
                    title="No customers found"
                    description={
                        search
                            ? "Try changing your search term."
                            : "This segment currently has no matching customers."
                    }
                    actionLabel="Clear search"
                    onAction={() => setSearch("")}
                />
            )}
        </main>
    );
}
