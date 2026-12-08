import { apiClient } from "@/services/api/axios.config";
import type { ApiResponse } from "@/services/api/api.types";

export interface DashboardData {
    totalCustomers: number;
    identifiedCustomers: number;
    targetingOpportunities: number;
    campaignEligible: number;
}

export const dashboardApi = {
    getDashboard: async (): Promise<DashboardData> => {
        const response = await apiClient.get<ApiResponse<DashboardData>>(
            "/dashboard",
        );

        return response.data.data;
    },
};