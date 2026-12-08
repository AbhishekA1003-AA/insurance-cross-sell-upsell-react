import { apiClient } from "@/services/api/axios.config";
import type { ApiResponse } from "@/services/api/api.types";
import type { Customer } from "@/services/customers/customers.api";

export interface EligibilityInfo {
    eligible: boolean;
    status: string;
    reasons: string[];
}

export interface RuleMatch {
    ruleId: string;
    ruleName: string;
    segmentId: string;
    segmentName: string;
    priority: number;
    opportunity: string;
}

export interface CustomerEvaluation {
    customer: Customer;
    matched: boolean;
    matchedRules: RuleMatch[];
    matchedSegments: string[];
    opportunities: string[];
    eligibility: EligibilityInfo;
}

export interface EligibilityQueryParams {
    status?: string;
    search?: string;
}

export const eligibilityApi = {
    async getCustomers(
        params?: EligibilityQueryParams,
    ): Promise<CustomerEvaluation[]> {
        const response = await apiClient.get<ApiResponse<CustomerEvaluation[]>>(
            "/eligibility",
            { params },
        );

        return response.data.data;
    },
};