
import type { SegmentCustomer } from "../../types/segments.types.js";

import "./segment.customers.table.css";

interface Props {
    customers: SegmentCustomer[];
    onCustomerClick?: (customerId: string) => void;
}

function getCustomerId(customer: SegmentCustomer): string {
    return String(customer.customer_id ?? customer.customerId ?? "");
}

function getCustomerName(customer: SegmentCustomer): string {
    return String(
        customer.name ??
        customer.full_name ??
        customer.customer_name ??
        "—",
    );
}

function getCustomerEmail(customer: SegmentCustomer): string {
    return String(customer.email ?? customer.email_id ?? "—");
}

function getCustomerMobile(customer: SegmentCustomer): string {
    return String(customer.mobile ?? customer.mobile_number ?? "—");
}

export default function SegmentCustomersTable({
    customers,
    onCustomerClick,
}: Props) {
    if (customers.length === 0) {
        return (
            <div className="segment-customers-table__empty">
                No customers found in this segment.
            </div>
        );
    }

    return (
        <div className="segment-customers-table-wrapper">
            <table className="segment-customers-table">
                <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>Customer Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer, index) => {
                        const customerId = getCustomerId(customer);

                        return (
                            <tr
                                key={customerId || index}
                                onClick={() =>
                                    customerId &&
                                    onCustomerClick?.(customerId)
                                }
                                className={
                                    onCustomerClick
                                        ? "segment-customers-table__clickable"
                                        : ""
                                }
                            >
                                <td>{customerId || "—"}</td>
                                <td>{getCustomerName(customer)}</td>
                                <td>{getCustomerEmail(customer)}</td>
                                <td>{getCustomerMobile(customer)}</td>
                                <td>
                                    {customerId && onCustomerClick ? (
                                        <button
                                            type="button"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onCustomerClick(customerId);
                                            }}
                                        >
                                            View
                                        </button>
                                    ) : (
                                        "—"
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
