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

interface CustomerPayload {
    customer_id: string;
    customer_status: string;
    personal_details: {
        first_name: string;
        middle_name: string;
        last_name: string;
        date_of_birth: string;
        gender: string;
    };
    contact: {
        email_id: string;
        mobile_number: string;
    };
    addresses: Array<{ city: string; state: string }>;
    product_categories_owned: string;
    policies: Array<{
        policy_id: string;
        policy_number: string;
        plan_name: string;
        policy_status: string;
        annualized_premium: number;
        sum_assured: number;
    }>;
    consent: {
        has_marketing_consent: boolean;
        channel_preferences: {
            email: boolean;
            sms: boolean;
            whatsapp: boolean;
        };
    };
}

function displayName(customer: CustomerPayload): string {
    return [
        customer.personal_details.first_name,
        customer.personal_details.middle_name,
        customer.personal_details.last_name,
    ]
        .filter(Boolean)
        .join(" ");
}

function ageFromDateOfBirth(dateOfBirth: string): number | undefined {
    if (!dateOfBirth) {
        return undefined;
    }

    const born = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - born.getFullYear();
    const month = today.getMonth() - born.getMonth();

    if (month < 0 || (month === 0 && today.getDate() < born.getDate())) {
        age -= 1;
    }

    return age;
}

export default function CustomerDetailsPage() {
    const { customerId } = useParams();
    const navigate = useNavigate();

    const customerQuery = useQuery({
        queryKey: ["customer", customerId],
        enabled: Boolean(customerId),
        queryFn: async (): Promise<Customer> => {
            const response = await apiClient.get<
                ApiResponse<{ customer: CustomerPayload }>
            >(`/customers/${customerId}`);

            const customer = response.data.data.customer;

            return {
                customerId: customer.customer_id,
                name: displayName(customer),
                email: customer.contact.email_id || undefined,
                phone: customer.contact.mobile_number || undefined,
                age: ageFromDateOfBirth(customer.personal_details.date_of_birth),
                gender: customer.personal_details.gender,
                city: customer.addresses[0]?.city,
                state: customer.addresses[0]?.state,
                status: customer.customer_status,
                products: customer.product_categories_owned
                    ? [customer.product_categories_owned]
                    : [],
                policies: customer.policies.map((policy) => ({
                    policyId: policy.policy_id,
                    productName: policy.plan_name || "Policy not fetched",
                    policyNumber: policy.policy_number,
                    status: policy.policy_status,
                    premium: policy.annualized_premium,
                    sumAssured: policy.sum_assured,
                })),
                consent: {
                    marketing: customer.consent.has_marketing_consent,
                    email: customer.consent.channel_preferences.email,
                    sms: customer.consent.channel_preferences.sms,
                    whatsapp: customer.consent.channel_preferences.whatsapp,
                },
            };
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

                                <StatusBadge
                                    status={
                                        policy.status === "Inforce"
                                            ? "active"
                                            : (policy.status ?? "active")
                                    }
                                    label={policy.status ?? "Active"}
                                />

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