
import type {
    MatchLogic,
    Rule,
    RuleCondition,
    RuleConditionGroup,
    RuleDataType,
    RuleFieldOption,
    RuleOperator,
    RulePayload,
    RulePriority,
    RuleStatus,
} from "../types/rules.types";

export const DEFAULT_PAGE_SIZE = 10;

export const EMPTY_CONDITION = (): RuleCondition => ({
    id: crypto.randomUUID(),
    entity: "Customer",
    field: "",
    label: "",
    operator: "equals",
    value: "",
    dataType: "string",
});

export const EMPTY_CONDITION_GROUP = (): RuleConditionGroup => ({
    id: crypto.randomUUID(),
    logic: "ALL",
    conditions: [EMPTY_CONDITION()],
});

export const EMPTY_RULE_FORM: RulePayload = {
    name: "",
    description: "",
    category: "",
    ruleType: "opportunity",
    classification: "cross_sell",
    productType: [],
    customerScope: "Individual customers",
    priority: "P3",
    matchLogic: "ALL",
    conditionGroups: [EMPTY_CONDITION_GROUP()],
    criteria: "",
    recommendation: "",
    tags: [],
    status: "Draft",
};

export const RULE_STATUS_LABELS: Record<RuleStatus, string> = {
    Draft: "Draft",
    Enabled: "Enabled",
    Disabled: "Disabled",
};

export const PRIORITY_LABELS: Record<RulePriority, string> = {
    P0: "Critical",
    P1: "Very High",
    P2: "High",
    P3: "Medium",
    P4: "Low",
};

export const getPriorityScore = (
    priority: RulePriority | null,
    priorities: { value: RulePriority; score: number }[],
): number | null => {
    if (!priority) return null;

    return priorities.find((item) => item.value === priority)?.score ?? null;
};

export const getStatusClass = (status: RuleStatus): string =>
    `status-${status.toLowerCase()}`;

export const getPriorityClass = (
    priority: RulePriority | null,
): string => priority ? `priority-${priority.toLowerCase()}` : "";

export const getClassificationLabel = (
    classification: Rule["classification"],
): string => {
    if (classification === "cross_sell") return "Cross-sell";
    if (classification === "upsell") return "Upsell";
    return "Mandatory Gate";
};

export const getCategoryLabel = (
    category: string,
    categories: { value: string; label: string }[],
): string =>
    categories.find((item) => item.value === category)?.label ?? category;

export const getConditionField = (
    fieldPath: string,
    fields: RuleFieldOption[],
): RuleFieldOption | undefined =>
    fields.find((field) => field.value === fieldPath);

export const getOperatorsForField = (
    fieldPath: string,
    fields: RuleFieldOption[],
): RuleOperator[] =>
    getConditionField(fieldPath, fields)?.operators ?? [];

export const getDataTypeForField = (
    fieldPath: string,
    fields: RuleFieldOption[],
): RuleDataType =>
    getConditionField(fieldPath, fields)?.dataType ?? "string";

export const updateConditionField = (
    condition: RuleCondition,
    fieldPath: string,
    fields: RuleFieldOption[],
): RuleCondition => {
    const selectedField = getConditionField(fieldPath, fields);

    if (!selectedField) return condition;

    const operator = selectedField.operators.includes(condition.operator)
        ? condition.operator
        : selectedField.operators[0] ?? "equals";

    return {
        ...condition,
        entity: selectedField.entity,
        field: selectedField.value,
        label: selectedField.label,
        dataType: selectedField.dataType,
        operator,
        value: selectedField.dataType === "boolean" ? true : "",
    };
};

export const validateRuleForm = (
    values: RulePayload,
): Record<string, string> => {
    const errors: Record<string, string> = {};

    if (!values.name.trim()) errors.name = "Rule name is required.";
    if (!values.category) errors.category = "Select a category.";

    if (values.ruleType === "opportunity" && !values.classification) {
        errors.classification = "Select a classification.";
    }

    if (values.ruleType === "opportunity" && !values.priority) {
        errors.priority = "Select a priority.";
    }

    if (values.ruleType === "mandatory_gate") {
        if (values.priority !== null) {
            errors.priority = "Mandatory gates cannot have a priority.";
        }
    }

    if (!values.conditionGroups.length) {
        errors.conditions = "Add at least one condition group.";
    }

    values.conditionGroups.forEach((group, groupIndex) => {
        if (!group.conditions.length) {
            errors[`group-${groupIndex}`] = "Add at least one condition.";
        }

        group.conditions.forEach((condition, conditionIndex) => {
            const key = `condition-${groupIndex}-${conditionIndex}`;

            if (!condition.field) {
                errors[key] = "Select a field.";
            }

            if (
                !["is_empty", "is_not_empty"].includes(condition.operator) &&
                (condition.value === "" || condition.value === undefined)
            ) {
                errors[key] = "Enter a condition value.";
            }
        });
    });

    if (!values.recommendation.trim()) {
        errors.recommendation = "Recommendation is required.";
    }

    return errors;
};

export const flattenRules = (rules: Rule[]): Rule[] =>
    rules.flatMap((rule) => [rule, ...flattenRules(rule.subRules ?? [])]);

export const findRuleById = (
    rules: Rule[],
    id: string,
): Rule | undefined =>
    flattenRules(rules).find((rule) => rule.id === id || rule.ruleId === id);

export const getRulePayload = (values: RulePayload): RulePayload => ({
    ...values,
    priority: values.ruleType === "mandatory_gate" ? null : values.priority,
    classification:
        values.ruleType === "mandatory_gate" ? null : values.classification,
    productType: values.productType ?? [],
    tags: values.tags ?? [],
    conditionGroups: values.conditionGroups.map((group) => ({
        ...group,
        conditions: group.conditions.map((condition) => ({
            ...condition,
            value: ["is_empty", "is_not_empty"].includes(condition.operator)
                ? ""
                : condition.value,
        })),
    })),
});

export const getRuleInitialValues = (rule?: Rule): RulePayload => {
    if (!rule) {
        return {
            ...EMPTY_RULE_FORM,
            conditionGroups: [EMPTY_CONDITION_GROUP()],
        };
    }

    return {
        name: rule.name,
        description: rule.description,
        category: rule.category,
        ruleType: rule.ruleType,
        classification: rule.classification,
        productType: [...(rule.productType ?? [])],
        customerScope: rule.customerScope,
        priority: rule.priority,
        matchLogic: rule.matchLogic,
        conditionGroups: rule.conditionGroups?.length
            ? rule.conditionGroups.map((group) => ({
                ...group,
                conditions: group.conditions.map((condition) => ({ ...condition })),
            }))
            : [EMPTY_CONDITION_GROUP()],
        criteria: rule.criteria,
        recommendation: rule.recommendation,
        tags: [...(rule.tags ?? [])],
        status: rule.status,
        parentRuleId: rule.parentRuleId,
    };
};

export const getOperatorLabel = (operator: RuleOperator): string => {
    const labels: Record<RuleOperator, string> = {
        equals: "Equals",
        not_equals: "Does not equal",
        contains: "Contains",
        not_contains: "Does not contain",
        in: "Is one of",
        not_in: "Is not one of",
        is_empty: "Is empty",
        is_not_empty: "Is not empty",
        greater_than: "Greater than",
        greater_than_or_equal: "Greater than or equal",
        less_than: "Less than",
        less_than_or_equal: "Less than or equal",
    };

    return labels[operator];
};

export const getMatchLogicLabel = (logic: MatchLogic): string =>
    logic === "ALL" ? "All conditions must match" : "Any condition can match";
