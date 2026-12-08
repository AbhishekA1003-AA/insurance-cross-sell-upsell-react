
import { rulesApi } from "@/app/services/api/rules/rule.api";

import type {
    Rule,
    RuleBuilderOptions,
    RuleFilters,
    RuleListResult,
    RulePayload,
    RuleSummary,
} from "../types/rules.types";

export const rulesService = {
    getOptions: (): Promise<RuleBuilderOptions> =>
        rulesApi.getOptions(),

    getSummary: (): Promise<RuleSummary> =>
        rulesApi.getSummary(),

    getRules: (filters: RuleFilters): Promise<RuleListResult> =>
        rulesApi.getRules(filters),

    getRuleById: (id: string): Promise<Rule> =>
        rulesApi.getRuleById(id),

    createRule: (payload: RulePayload): Promise<Rule> =>
        rulesApi.createRule(payload),

    updateRule: (id: string, payload: RulePayload): Promise<Rule> =>
        rulesApi.updateRule(id, payload),

    deleteRule: (id: string): Promise<void> =>
        rulesApi.deleteRule(id),
};
