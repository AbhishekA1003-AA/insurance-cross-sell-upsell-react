
import { apiClient } from "@/app/services/api/axios.config";

import type {
    ApiResponse,
    Rule,
    RuleBuilderOptions,
    RuleFilters,
    RuleListResult,
    RulePayload,
    RuleStatus,
    RuleSummary,
} from "@/app/pages/Rules/types/rules.types";

const BASE_URL = "/rules";

export const rulesApi = {
    async getOptions(): Promise<RuleBuilderOptions> {
        const response = await apiClient.get<ApiResponse<RuleBuilderOptions>>(
            `${BASE_URL}/options`,
        );

        return response.data.data;
    },

    async getSummary(): Promise<RuleSummary> {
        const response = await apiClient.get<ApiResponse<RuleSummary>>(
            `${BASE_URL}/summary`,
        );

        return response.data.data;
    },

    async getRules(filters: RuleFilters): Promise<RuleListResult> {
        const response = await apiClient.get<ApiResponse<Rule[]>>(
            BASE_URL,
            { params: filters },
        );

        return {
            items: response.data.data,
            pagination: response.data.meta?.pagination ?? {
                page: filters.page,
                limit: filters.limit,
                total: response.data.data.length,
                totalPages: 1,
            },
        };
    },

    async getRuleById(id: string): Promise<Rule> {
        const response = await apiClient.get<ApiResponse<Rule>>(
            `${BASE_URL}/${encodeURIComponent(id)}`,
        );

        return response.data.data;
    },

    async createRule(payload: RulePayload): Promise<Rule> {
        const response = await apiClient.post<ApiResponse<Rule>>(
            BASE_URL,
            payload,
        );

        return response.data.data;
    },

    async updateRule(id: string, payload: RulePayload): Promise<Rule> {
        const response = await apiClient.patch<ApiResponse<Rule>>(
            `${BASE_URL}/${encodeURIComponent(id)}`,
            payload,
        );

        return response.data.data;
    },

    async updateRuleStatus(
        id: string,
        status: RuleStatus,
    ): Promise<Rule> {
        const response = await apiClient.patch<ApiResponse<Rule>>(
            `${BASE_URL}/${encodeURIComponent(id)}/status`,
            { status },
        );

        return response.data.data;
    },

    async deleteRule(id: string): Promise<void> {
        await apiClient.delete<ApiResponse<null>>(
            `${BASE_URL}/${encodeURIComponent(id)}`,
        );
    },
};
