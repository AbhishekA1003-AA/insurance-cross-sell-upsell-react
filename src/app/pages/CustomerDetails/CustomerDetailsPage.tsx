import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";
import { EmptyState } from "@/app/components/common/EmptyState/EmptyState";
import { StatusBadge } from "@/app/components/common/StatusBadge/StatusBadge";

import "./CustomerDetailsPage.css";

interface CustomerPolicy {
    policyId: string;
    productName: string;
    policyNumber?: string;
    status?: string;
    premium?: number;
    sumAssured?: number;
}

interface Customer {
    customerId: string;
    name: string;
    email?: string;
    phone?: string;
    age?: number;
    gender?: string;
    city?: string;
    state?: string;
    status?: string;
    products?: string[];
    policies?: CustomerPolicy[];
    consent?: {
        marketing?: boolean;
        email?: boolean;
        sms?: boolean;
        whatsapp?: boolean;
    };
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export default function CustomerDetailsPage() {
    const { customerId } = useParams();
    const navigate = useNavigate();

    const customerQuery = useQuery({
        queryKey: ["customer", customerId],
        enabled: Boolean(customerId),
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<Customer>>(
                `/customers/${customerId}`,
            );

            return response.data.data;
        },
    });

    if (customerQuery.isLoading) {
        return <LoadingState message="Loading customer details..." />;
    }

    if (customerQuery.isError) {
        return (
            <ErrorState
                title="Unable to load customer"
                message="Customer details could not be retrieved."
                onRetry={() => customerQuery.refetch()}
            />
        );
    }

    const customer = customerQuery.data;

    if (!customer) {
        return (
            <EmptyState
                title="Customer not found"
                message="The requested customer does not exist."
            />
        );
    }

    return (
        <div className="customer-details-page">
            <PageHeader
                title={customer.name}
                description={`Customer ID: ${customer.customerId}`}
                actions={
                    <button
                        type="button"
                        className="customer-back-button"
                        onClick={() => navigate("/customers")}
                    >
                        <ArrowLeft size={16} />
                        Back to Customers
                    </button>
                }
            />

            <section className="customer-details-card">
                <div className="customer-details-header">
                    <div className="customer-avatar">
                        {customer.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h2>{customer.name}</h2>
                        <p>{customer.customerId}</p>
                    </div>

                    <StatusBadge status={customer.status ?? "active"} />
                </div>

                <div className="customer-information-grid">
                    <div>
                        <span>Email</span>
                        <strong>{customer.email ?? "-"}</strong>
                    </div>

                    <div>
                        <span>Phone</span>
                        <strong>{customer.phone ?? "-"}</strong>
                    </div>

                    <div>
                        <span>Age</span>
                        <strong>{customer.age ?? "-"}</strong>
                    </div>

                    <div>
                        <span>Gender</span>
                        <strong>{customer.gender ?? "-"}</strong>
                    </div>

                    <div>
                        <span>City</span>
                        <strong>{customer.city ?? "-"}</strong>
                    </div>

                    <div>
                        <span>State</span>
                        <strong>{customer.state ?? "-"}</strong>
                    </div>
                </div>
            </section>

            <section className="customer-details-card">
                <h2>Customer Products</h2>

                {customer.products?.length ? (
                    <div className="customer-products">
                        {customer.products.map((product) => (
                            <span key={product} className="customer-product-chip">
                                {product}
                            </span>
                        ))}
                    </div>
                ) : (
                    <p className="customer-details-muted">
                        No product information available.
                    </p>
                )}
            </section>

            <section className="customer-details-card">
                <h2>Policies</h2>

                {customer.policies?.length ? (
                    <div className="customer-policies">
                        {customer.policies.map((policy) => (
                            <div className="customer-policy-card" key={policy.policyId}>
                                <div>
                                    <strong>{policy.productName}</strong>
                                    <span>{policy.policyNumber ?? policy.policyId}</span>
                                </div>

                                <StatusBadge status={policy.status ?? "active"} />

                                <div>
                                    <span>Premium</span>
                                    <strong>
                                        {policy.premium !== undefined
                                            ? policy.premium.toLocaleString()
                                            : "-"}
                                    </strong>
                                </div>

                                <div>
                                    <span>Sum Assured</span>
                                    <strong>
                                        {policy.sumAssured !== undefined
                                            ? policy.sumAssured.toLocaleString()
                                            : "-"}
                                    </strong>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="customer-details-muted">
                        No policy information available.
                    </p>
                )}
            </section>

            <section className="customer-details-card">
                <h2>Marketing Consent</h2>

                <div className="customer-consent-grid">
                    <ConsentItem
                        label="Marketing"
                        enabled={customer.consent?.marketing}
                    />

                    <ConsentItem
                        label="Email"
                        enabled={customer.consent?.email}
                    />

                    <ConsentItem
                        label="SMS"
                        enabled={customer.consent?.sms}
                    />

                    <ConsentItem
                        label="WhatsApp"
                        enabled={customer.consent?.whatsapp}
                    />
                </div>
            </section>
        </div>
    );
}

function ConsentItem({
    label,
    enabled,
}: {
    label: string;
    enabled?: boolean;
}) {
    return (
        <div className="customer-consent-item">
            <span>{label}</span>

            <StatusBadge
                status={enabled ? "active" : "inactive"}
                label={enabled ? "Granted" : "Not Granted"}
            />
        </div>
    );
}