
import { useDispatch, useSelector } from "react-redux";

import type { RootState, AppDispatch } from "@/app/store";

import {
    addCustomRule,
    updateCustomRule,
    deleteCustomRule,
    clearCustomRules,
} from "@/app/store/slices/customRulesSlice";

import type { Rule } from "../types/rules.types";

export const useCustomRules = () => {
    const dispatch = useDispatch<AppDispatch>();

    const customRules = useSelector(
        (state: RootState) => state.customRules.items,
    );

    return {
        customRules,
        addRule: (rule: Rule) => dispatch(addCustomRule(rule)),
        updateRule: (rule: Rule) => dispatch(updateCustomRule(rule)),
        deleteRule: (id: string) => dispatch(deleteCustomRule(id)),
        clearRules: () => dispatch(clearCustomRules()),
    };
};
