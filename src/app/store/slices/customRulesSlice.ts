
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { Rule } from "@/app/pages/Rules/types/rules.types";

interface CustomRulesState {
    items: Rule[];
}

const initialState: CustomRulesState = {
    items: [],
};

const customRulesSlice = createSlice({
    name: "customRules",
    initialState,
    reducers: {
        addCustomRule: (state, action: PayloadAction<Rule>) => {
            state.items.unshift(action.payload);
        },

        updateCustomRule: (state, action: PayloadAction<Rule>) => {
            const index = state.items.findIndex(
                (rule) => rule.id === action.payload.id,
            );

            if (index !== -1) {
                state.items[index] = action.payload;
            }
        },

        deleteCustomRule: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (rule) => rule.id !== action.payload,
            );
        },

        clearCustomRules: (state) => {
            state.items = [];
        },
    },
});

export const {
    addCustomRule,
    updateCustomRule,
    deleteCustomRule,
    clearCustomRules,
} = customRulesSlice.actions;

export default customRulesSlice.reducer;
