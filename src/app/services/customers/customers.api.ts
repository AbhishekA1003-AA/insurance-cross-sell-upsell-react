import { apiClient } from "@/app/services/api/axios.config";
import type { ApiResponse } from "@/app/services/api/api.types";

export interface Customer {
    customer_id: string;
    customer_status: string;
    personal_details: {
        first_name: string;
        middle_name: string;
        last_name: string;
        date_of_birth: string;
        gender: string;
    };
    financial_details: {
        annual_income: number;
    };
    employment: {
        occupation: string;
    };
    contact: {
        email_id: string;
        mobile_number: string;
    };
    addresses: Array<{
        city: string;
        state: string;
    }>;
    policies: unknown[];
}

export interface CustomerQueryParams {
    search?: string;
    identified?: boolean;
    eligibility?: string;
    segment?: string;
}

export const customersApi = {
    getCustomers: async (params?: CustomerQueryParams): Promise<Customer[]> => {
        const response = await apiClient.get<
            ApiResponse<{ customers: Array<{ customer: Customer }> }>
        >("/customers", { params });

        return response.data.data.customers.map((item) => item.customer);
    },

    getCustomerById: async (customerId: string): Promise<Customer> => {
        const response = await apiClient.get<
            ApiResponse<{ customer: Customer }>
        >(`/customers/${customerId}`);

        return response.data.data.customer;
    },
};