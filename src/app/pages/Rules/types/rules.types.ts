
export type RulePriority = "P0" | "P1" | "P2" | "P3" | "P4";
export type RuleStatus = "Draft" | "Enabled" | "Disabled";
export type RuleClassification = "cross_sell" | "upsell" | null;
export type RuleType = "mandatory_gate" | "opportunity";
export type MatchLogic = "ALL" | "ANY";

export type RuleDataType =
    | "string"
    | "number"
    | "boolean"
    | "date"
    | "list";

export type RuleEntity =
    | "Customer"
    | "PersonalDetails"
    | "FinancialDetails"
    | "ExistingProducts"
    | "CustomerSegments"
    | "ProductEligibility";

export type RuleOperator =
    | "equals"
    | "not_equals"
    | "contains"
    | "not_contains"
    | "in"
    | "not_in"
    | "is_empty"
    | "is_not_empty"
    | "greater_than"
    | "greater_than_or_equal"
    | "less_than"
    | "less_than_or_equal";

export interface RuleCondition {
    id: string;
    entity: RuleEntity;
    field: string;
    label: string;
    operator: RuleOperator;
    value?: string | number | boolean | string[];
    dataType: RuleDataType;
}

export interface RuleConditionGroup {
    id: string;
    logic: MatchLogic;
    conditions: RuleCondition[];
}

export interface Rule {
    id: string;
    parentRuleId: string | null;
    ruleId: string;
    name: string;
    description: string;
    category: string;
    ruleType: RuleType;
    classification: RuleClassification;
    productType: string[];
    customerScope: string;
    priority: RulePriority | null;
    score: number | null;
    status: RuleStatus;
    matchLogic: MatchLogic;
    conditionGroups: RuleConditionGroup[];
    criteria: string;
    recommendation: string;
    dataDependencies: string[];
    tags: string[];
    isSystemRule: boolean;
    isEditable: boolean;
    isDeletable: boolean;
    subRules: Rule[];
    createdAt?: string;
    updatedAt?: string;
}

export interface RuleFieldOption {
    entity: RuleEntity;
    value: string;
    label: string;
    dataType: RuleDataType;
    operators: RuleOperator[];
}

export interface RuleCategoryOption {
    value: string;
    label: string;
    description?: string;
}

export interface ProductOption {
    value: string;
    label: string;
    category?: string;
    active: boolean;
}

export interface RulePriorityOption {
    value: RulePriority;
    label: string;
    score: number;
}

export interface RuleBuilderOptions {
    entities: { value: RuleEntity; label: string }[];
    fields: RuleFieldOption[];
    categories: RuleCategoryOption[];
    products: ProductOption[];
    priorities: RulePriorityOption[];
    statuses: RuleStatus[];
    classifications: Exclude<RuleClassification, null>[];
    ruleTypes: RuleType[];
    operators: Record<RuleDataType, RuleOperator[]>;
}

export interface RuleFilters {
    search?: string;
    category?: RuleCategoryKey;
    classification?: RuleClassification;
    ruleType?: RuleType;
    status?: RuleStatus;
    priority?: RulePriority;
    productType?: string;
    page: number;
    limit: number;
}

export interface RulePagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface RuleListResult {
    items: Rule[];
    pagination: RulePagination;
}

export interface RuleCategoryCounts {
    mandatoryGates: number;
    protectionGap: number;
    productGap: number;
    lifeStage: number;
    policyLifecycle: number;
    valueLoyalty: number;
    behaviourIntent: number;
    engagement: number;
}

export type RuleCategoryKey = keyof RuleCategoryCounts;

export interface RuleSummary {
    total: number;
    enabled: number;
    disabled: number;
    draft: number;
    crossSell: number;
    upsell: number;
    mandatoryGates: number;
    opportunityRules: number;
    categoryCounts: RuleCategoryCounts;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    meta?: {
        pagination?: RulePagination;
    };
}

export interface RulePayload {
    name: string;
    description: string;
    category: string;
    ruleType: RuleType;
    classification: RuleClassification;
    productType: string[];
    customerScope: string;
    priority: RulePriority | null;
    matchLogic: MatchLogic;
    conditionGroups: RuleConditionGroup[];
    criteria: string;
    recommendation: string;
    tags: string[];
    status: RuleStatus;
    parentRuleId?: string | null;
}

export interface RuleFormValues extends RulePayload {
    ruleId?: string;
}

export interface RuleState {
    selectedRule: Rule | null;
    isFormOpen: boolean;
    formMode: "create" | "edit";
    search: string;
}
