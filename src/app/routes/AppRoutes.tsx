
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { MainLayout } from "@/app/layouts/MainLayout";
import { ROUTES } from "@/app/routes/route.constants";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";

const DashboardPage = lazy(
    () => import("@/app/pages/Dashboard/DashboardPage"),
);

const CustomersPage = lazy(
    () => import("@/app/pages/Customers/CustomersPage"),
);

const CustomerDetailsPage = lazy(
    () => import("@/app/pages/CustomerDetails/CustomerDetailsPage"),
);

const RulesPage = lazy(() => import("@/app/pages/Rules"));
const SegmentsPage = lazy(() => import("@/app/pages/Segments"));
const SegmentDetails = lazy(() => import("@/app/pages/Segments/SegmentDetails"));
const SegmentCustomers = lazy(() => import("@/app/pages/Segments/SegmentCustomers"));

const RuleDetailsPage = lazy(
    () => import("@/app/pages/RuleDetails/RuleDetailsPage"),
);

const EligibilityPage = lazy(
    () => import("@/app/pages/Eligibility/EligibilityPage"),
);

const SettingsPage = lazy(
    () => import("@/app/pages/Settings/SettingsPage"),
);

const NotFoundPage = lazy(
    () => import("@/app/pages/NotFound/NotFoundPage"),
);

function ComingSoonPage() {
    return (
        <div className="coming-soon-page">
            <h2>Coming Soon</h2>
            <p>This module is currently under development.</p>
        </div>
    );
}

export function AppRoutes() {
    return (
        <Suspense
            fallback={<LoadingState message="Loading page..." />}
        >
            <Routes>
                <Route element={<MainLayout />}>
                    {/* MAIN */}

                    <Route
                        path={ROUTES.DASHBOARD}
                        element={<DashboardPage />}
                    />

                    <Route
                        path={ROUTES.CUSTOMERS}
                        element={<CustomersPage />}
                    />

                    <Route
                        path={ROUTES.CUSTOMER_DETAILS}
                        element={<CustomerDetailsPage />}
                    />

                    <Route
                        path={ROUTES.SEGMENTS}
                        element={<SegmentsPage />}
                    />

                    <Route
                        path={ROUTES.SEGMENT_DETAILS}
                        element={<SegmentDetails />}
                    />

                    <Route
                        path={ROUTES.SEGMENT_CUSTOMERS}
                        element={<SegmentCustomers />}
                    />

                    <Route
                        path={ROUTES.RULES}
                        element={<RulesPage />}
                    />

                    <Route
                        path={ROUTES.RULE_DETAILS}
                        element={<RuleDetailsPage />}
                    />

                    <Route
                        path="/targeting-opportunities"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path={ROUTES.ELIGIBILITY}
                        element={<EligibilityPage />}
                    />

                    {/* OPERATIONS */}

                    <Route
                        path="/evaluation-runs"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path="/data-quality"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path="/reports"
                        element={<ComingSoonPage />}
                    />

                    {/* CAMPAIGN MANAGEMENT */}

                    <Route
                        path="/campaigns"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path="/configuration"
                        element={<SettingsPage />}
                    />

                    {/* FOOTER PAGES */}

                    <Route
                        path="/privacy-policy"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path="/terms-of-use"
                        element={<ComingSoonPage />}
                    />

                    <Route
                        path="/help-support"
                        element={<ComingSoonPage />}
                    />

                    {/* EXISTING SETTINGS ROUTE */}

                    <Route
                        path={ROUTES.SETTINGS}
                        element={<SettingsPage />}
                    />

                    {/* NOT FOUND */}

                    <Route
                        path={ROUTES.NOT_FOUND}
                        element={<NotFoundPage />}
                    />
                </Route>

                <Route
                    path="/"
                    element={
                        <Navigate
                            to={ROUTES.DASHBOARD}
                            replace
                        />
                    }
                />

                <Route
                    path="*"
                    element={
                        <Navigate
                            to={ROUTES.NOT_FOUND}
                            replace
                        />
                    }
                />
            </Routes>
        </Suspense>
    );
}
