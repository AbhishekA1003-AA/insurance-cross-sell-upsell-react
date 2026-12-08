
import { useMemo, useState } from "react";
import { toast } from "react-hot-toast";

import RulesHeader from "@/app/pages/Rules/components/RulesHeader";
import RulesSummary from "@/app/pages/Rules/components/RulesSummary";
import RulesFilters from "@/app/pages/Rules/components/RulesFilters";
import RulesTable from "@/app/pages/Rules/components/RulesTable";
import RuleCategoryTree from "@/app/pages/Rules/components/RuleCategoryTree";
import RuleDetails from "@/app/pages/Rules/components/RuleDetails";
import RuleForm from "@/app/pages/Rules/components/RuleForm";
import DeleteRuleDialog from "@/app/pages/Rules/components/DeleteRuleDialog";

import {
    useDeleteRule,
    useRuleBuilderOptions,
    useRuleSummary,
    useRules,
} from "./hooks/useRules";

import type {
    Rule,
    RuleFilters,
} from "./types/rules.types";

import "./rules.css";

const initialFilters: RuleFilters = {
    search: "",
    category: undefined,
    classification: null,
    ruleType: undefined,
    status: undefined,
    priority: undefined,
    productType: "",
    page: 1,
    limit: 10,
};

export default function RulesPage() {
    const [filters, setFilters] = useState<RuleFilters>(initialFilters);
    const [selectedRule, setSelectedRule] = useState<Rule | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [formMode, setFormMode] = useState<"create" | "edit">("create");
    const [editingRule, setEditingRule] = useState<Rule | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Rule | null>(null);

    const { data: summary, isLoading: summaryLoading } = useRuleSummary();
    const { data: options, isLoading: optionsLoading } = useRuleBuilderOptions();

    const {
        data: rulesResult,
        isLoading: rulesLoading,
        isFetching,
        error,
    } = useRules(filters);

    const deleteMutation = useDeleteRule();

    const rules = rulesResult?.items ?? [];
    const pagination = rulesResult?.pagination;

    const categoryRules = useMemo(() => {
        if (!filters.category) return rules;
        return rules.filter((rule) => rule.category === filters.category);
    }, [rules, filters.category]);

    const updateFilters = (updates: Partial<RuleFilters>) => {
        setFilters((current) => ({
            ...current,
            ...updates,
            page: updates.page ?? 1,
        }));
    };

    const handleCreate = () => {
        setEditingRule(null);
        setFormMode("create");
        setFormOpen(true);
    };

    const handleEdit = (rule: Rule) => {
        if (!rule.isEditable) {
            toast.error("This system rule cannot be edited.");
            return;
        }

        setEditingRule(rule);
        setFormMode("edit");
        setFormOpen(true);
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            await deleteMutation.mutateAsync(deleteTarget.id);

            if (selectedRule?.id === deleteTarget.id) {
                setSelectedRule(null);
            }

            setDeleteTarget(null);
            toast.success("Rule deleted successfully.");
        } catch {
            toast.error("Unable to delete rule.");
        }
    };

    const handleFormSuccess = (rule: Rule) => {
        setFormOpen(false);
        setEditingRule(null);
        setSelectedRule(rule);
    };

    const handleFormClose = () => {
        setFormOpen(false);
        setEditingRule(null);
    };

    const handlePageChange = (page: number) => {
        setFilters((current) => ({ ...current, page }));
    };

    if (optionsLoading) {
        return <div className="rules-page-state">Loading rule configuration...</div>;
    }

    if (!options) {
        return (
            <div className="rules-page-state error">
                Unable to load rule builder configuration.
            </div>
        );
    }

    return (
        <main className="rules-page">
            <RulesHeader onCreate={handleCreate} />

            <RulesSummary
                summary={summary}
                loading={summaryLoading}
            />

            {error && (
                <div className="rules-error-banner">
                    Unable to fetch rules. Please try again.
                </div>
            )}

            <RulesFilters
                filters={filters}
                options={options}
                onChange={updateFilters}
                onReset={() => setFilters(initialFilters)}
            />

            <div className="rules-content-grid">
                <RuleCategoryTree
                    categories={options.categories}
                    selectedCategory={filters.category ?? ""}
                    onSelect={(category) => updateFilters({category: (category || undefined) as RuleFilters["category"]})}
                />

                <section className="rules-main-content">
                    <RulesTable
                        rules={categoryRules}
                        categoryCounts={filters.category ? summary?.categoryCounts?.[filters.category] ?? 0 : summary?.total ?? 0}
                        loading={rulesLoading || isFetching}
                        pagination={pagination}
                        selectedRuleId={selectedRule?.id}
                        onSelect={setSelectedRule}
                        onEdit={handleEdit}
                        onDelete={setDeleteTarget}
                        onPageChange={handlePageChange}
                    />
                </section>
            </div>

            {selectedRule && (
                <RuleDetails
                    rule={selectedRule}
                    options={options}
                    onClose={() => setSelectedRule(null)}
                    onEdit={() => handleEdit(selectedRule)}
                    onDelete={() => setDeleteTarget(selectedRule)}
                    onUpdated={(updatedRule: Rule) => setSelectedRule(updatedRule)}
                />
            )}

            {formOpen && (
                <RuleForm
                    mode={formMode}
                    rule={editingRule}
                    options={options}
                    onClose={handleFormClose}
                    onSuccess={handleFormSuccess}
                />
            )}

            {deleteTarget && (
                <DeleteRuleDialog
                    rule={deleteTarget}
                    loading={deleteMutation.isPending}
                    onCancel={() => setDeleteTarget(null)}
                    onConfirm={handleDelete}
                />
            )}
        </main>
    );
}
