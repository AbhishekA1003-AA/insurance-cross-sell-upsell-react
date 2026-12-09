
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { rulesService } from "../services/rules.service";

import type {
    RuleFilters,
    RulePayload,
    RuleStatus,
} from "../types/rules.types";

export const RULES_QUERY_KEYS = {
    all: ["rules"] as const,
    options: ["rules", "options"] as const,
    summary: ["rules", "summary"] as const,
    lists: () => [...RULES_QUERY_KEYS.all, "list"] as const,
    list: (filters: RuleFilters) =>
        [...RULES_QUERY_KEYS.lists(), filters] as const,
    details: () => [...RULES_QUERY_KEYS.all, "detail"] as const,
    detail: (id: string) => [...RULES_QUERY_KEYS.details(), id] as const,
};

export const useRuleBuilderOptions = () =>
    useQuery({
        queryKey: RULES_QUERY_KEYS.options,
        queryFn: rulesService.getOptions,
        staleTime: 5 * 60 * 1000,
    });

export const useRuleSummary = () =>
    useQuery({
        queryKey: RULES_QUERY_KEYS.summary,
        queryFn: rulesService.getSummary,
        staleTime: 60 * 1000,
    });

export const useRules = (filters: RuleFilters) =>
    useQuery({
        queryKey: RULES_QUERY_KEYS.list(filters),
        queryFn: () => rulesService.getRules(filters),
        placeholderData: (previousData) => previousData,
    });

export const useRule = (id?: string) =>
    useQuery({
        queryKey: RULES_QUERY_KEYS.detail(id ?? ""),
        queryFn: () => rulesService.getRuleById(id!),
        enabled: Boolean(id),
    });

export const useCreateRule = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: RulePayload) =>
            rulesService.createRule(payload),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: RULES_QUERY_KEYS.all,
            });
        },
    });
};

export const useUpdateRule = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: RulePayload;
        }) => rulesService.updateRule(id, payload),

        onSuccess: async (_, variables) => {
            await Promise.all([
                // Refresh only the rules listing
                queryClient.invalidateQueries({
                    queryKey: RULES_QUERY_KEYS.lists(),
                }),

                // Refresh summary counts
                queryClient.invalidateQueries({
                    queryKey: RULES_QUERY_KEYS.summary,
                }),

                // Refresh only the updated rule details
                queryClient.invalidateQueries({
                    queryKey: RULES_QUERY_KEYS.detail(variables.id),
                }),
            ]);
        },
    });
};

export const useUpdateRuleStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            status,
        }: {
            id: string;
            status: RuleStatus;
        }) => rulesService.updateRuleStatus(id, status),

        onSuccess: async (updatedRule) => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: RULES_QUERY_KEYS.lists(),
                }),

                queryClient.invalidateQueries({
                    queryKey: RULES_QUERY_KEYS.summary,
                }),

                queryClient.setQueryData(
                    RULES_QUERY_KEYS.detail(updatedRule.id),
                    updatedRule,
                ),
            ]);
        },
    });
};

export const useDeleteRule = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => rulesService.deleteRule(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: RULES_QUERY_KEYS.all,
            });
        },
    });
};
