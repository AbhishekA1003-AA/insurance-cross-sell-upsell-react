import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Eye } from "lucide-react";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { SearchInput } from "@/app/components/common/SearchInput/SearchInput";
import { DataTable } from "@/app/components/common/DataTable/DataTable";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./CustomersPage.css";

interface Customer {
    customerId: string;
    name: string;
    email?: string;
    phone?: string;
    age?: number;
    gender?: string;
    status?: string;
    productCount?: number;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export default function CustomersPage() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");

    const customersQuery = useQuery({
        queryKey: ["customers", search],
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<Customer[]>>(
                "/customers",
                {
                    params: search ? { search } : undefined,
                },
            );

            return response.data.data;
        },
    });

    if (customersQuery.isLoading) {
        return <LoadingState message="Loading customers..." />;
    }

    if (customersQuery.isError) {
        return (
            <ErrorState
                title="Unable to load customers"
                message="Customer data could not be loaded."
                onRetry={() => customersQuery.refetch()}
            />
        );
    }

    const customers = customersQuery.data ?? [];

    const columns = [
        {
            key: "customerId",
            header: "Customer ID",
        },
        {
            key: "name",
            header: "Customer Name",
        },
        {
            key: "email",
            header: "Email",
            render: (customer: Customer) => customer.email ?? "-",
        },
        {
            key: "phone",
            header: "Phone",
            render: (customer: Customer) => customer.phone ?? "-",
        },
        {
            key: "productCount",
            header: "Products",
            render: (customer: Customer) => customer.productCount ?? 0,
        },
        {
            key: "status",
            header: "Status",
            render: (customer: Customer) => (
                <StatusBadge
                    status={customer.status ?? "active"}
                    label={customer.status ?? "Active"}
                />
            ),
        },
        {
            key: "actions",
            header: "Action",
            render: (customer: Customer) => (
                <button
                    type="button"
                    className="customer-view-button"
                    onClick={(event) => {
                        event.stopPropagation();
                        navigate(`/customers/${customer.customerId}`);
                    }}
                >
                    <Eye size={16} />
                    View
                </button>
            ),
        },
    ];

    return (
        <div className="customers-page">
            <PageHeader
                title="Customers"
                description="View and manage customer profiles and product information."
            />

            <div className="customers-toolbar">
                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Search by customer name, ID, email or phone..."
                />

                <div className="customers-count">
                    {customers.length} customer{customers.length !== 1 ? "s" : ""}
                </div>
            </div>

            {customers.length === 0 ? (
                <EmptyState
                    title="No customers found"
                    message={
                        search
                            ? "Try changing your search criteria."
                            : "No customers are available."
                    }
                />
            ) : (
                <DataTable
                    columns={columns}
                    data={customers}
                    rowKey={(customer) => customer.customerId}
                    onRowClick={(customer) =>
                        navigate(`/customers/${customer.customerId}`)
                    }
                />
            )}
        </div>
    );
}