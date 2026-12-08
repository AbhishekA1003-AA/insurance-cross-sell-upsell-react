
import { configureStore } from "@reduxjs/toolkit";

import customRulesReducer from "./slices/customRulesSlice";

export const store = configureStore({
    reducer: {
        customRules: customRulesReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
