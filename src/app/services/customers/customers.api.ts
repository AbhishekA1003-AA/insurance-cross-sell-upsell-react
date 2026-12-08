import { apiClient } from "@/services/api/axios.config";
import type { ApiResponse } from "@/services/api/api.types";

export interface Customer {
    customerId: string;
    name: string;
    age: number;
    gender: string;
    city: string;
    occupation: string;
    annualIncome: number;
    customerStatus: "Active" | "Inactive";
    dependents: number;
    customerSince: string;
}

export interface CustomerQueryParams {
    search?: string;
    identified?: boolean;
    eligibility?: string;
    segment?: string;
}

export const customersApi = {
    getCustomers: async (params?: CustomerQueryParams): Promise<Customer[]> => {
        const response = await apiClient.get<ApiResponse<Customer[]>>(
            "/customers",
            { params },
        );

        return response.data.data;
    },

    getCustomerById: async (customerId: string): Promise<Customer> => {
        const response = await apiClient.get<ApiResponse<Customer>>(
            `/customers/${customerId}`,
        );

        return response.data.data;
    },
};