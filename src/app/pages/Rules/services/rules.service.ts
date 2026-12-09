import { rulesApi } from "@/app/services/api/rules/rule.api";
import type {
    Rule,
    RuleBuilderOptions,
    RuleFilters,
    RuleListResult,
    RulePayload,
    RuleStatus,
    RuleSummary,
} from "@/app/pages/Rules/types/rules.types";

export const rulesService = {
    getOptions: (): Promise<RuleBuilderOptions> => rulesApi.getOptions(),
    getSummary: (): Promise<RuleSummary> => rulesApi.getSummary(),
    getRules: (filters: RuleFilters): Promise<RuleListResult> => rulesApi.getRules(filters),
    getRuleById: (id: string): Promise<Rule> => rulesApi.getRuleById(id),
    createRule: (payload: RulePayload): Promise<Rule> => rulesApi.createRule(payload),
    updateRule: (id: string, payload: RulePayload): Promise<Rule> => rulesApi.updateRule(id, payload),
    updateRuleStatus: (id: string, status: RuleStatus): Promise<Rule> => rulesApi.updateRuleStatus(id, status),
    deleteRule: (id: string): Promise<void> => rulesApi.deleteRule(id),
};
