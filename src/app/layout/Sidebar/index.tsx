
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    Layers,
    GitBranch,
    Target,
    ShieldCheck,
    Activity,
    Database,
    FileBarChart,
    Megaphone,
    Settings,
} from "lucide-react";

import { ROUTES } from "@/app/routes/route.constants";

import "./sidebar.css";

interface SidebarProps {
    isCollapsed: boolean;
}

const navigationGroups = [
    {
        group: "Main",
        items: [
            {
                label: "Dashboard",
                path: ROUTES.DASHBOARD,
                icon: LayoutDashboard,
            },
            {
                label: "Customer Insights",
                path: ROUTES.CUSTOMERS,
                icon: Users,
            },
            {
                label: "Segments",
                path: ROUTES.SEGMENTS,
                icon: Layers,
            },
            {
                label: "Rules & Insights",
                path: ROUTES.RULES,
                icon: GitBranch,
            },
            {
                label: "Targeting Opportunities",
                path: "/targeting-opportunities",
                icon: Target,
            },
            {
                label: "Campaign Eligibility",
                path: ROUTES.ELIGIBILITY,
                icon: ShieldCheck,
            },
        ],
    },
    {
        group: "Operations",
        items: [
            {
                label: "Evaluation Runs",
                path: "/evaluation-runs",
                icon: Activity,
            },
            {
                label: "Data Quality",
                path: "/data-quality",
                icon: Database,
            },
            {
                label: "Reports & Exports",
                path: "/reports",
                icon: FileBarChart,
            },
        ],
    },
    {
        group: "Campaign Management",
        items: [
            {
                label: "Campaigns",
                path: "/campaigns",
                icon: Megaphone,
            },
            {
                label: "Configuration",
                path: "/configuration",
                icon: Settings,
            },
        ],
    },
];

export function Sidebar({ isCollapsed }: SidebarProps) {
    return (
        <aside
            className={`sidebar ${isCollapsed ? "collapsed" : ""}`}
            aria-label="Application sidebar"
        >
            <div className="sidebar-brand">
                <div className="sidebar-logo">
                    <span>CI</span>
                </div>

                <div className="sidebar-brand-content">
                    <h2>Customer IQ</h2>
                    <p>Intelligence Platform</p>
                </div>
            </div>

            <nav
                className="sidebar-navigation"
                aria-label="Main navigation"
            >
                {navigationGroups.map((group) => (
                    <div
                        className="sidebar-nav-group"
                        key={group.group}
                    >
                        <div
                            className="sidebar-section-heading"
                            title={group.group}
                        >
                            <span className="sidebar-section-dot" />
                            <span className="sidebar-section-label">
                                {group.group}
                            </span>
                        </div>

                        <div className="sidebar-nav-items">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === ROUTES.DASHBOARD}
                                        title={isCollapsed ? item.label : undefined}
                                        className={({ isActive }) =>
                                            `sidebar-nav-item ${
                                                isActive ? "active" : ""
                                            }`
                                        }
                                    >
                                        <span className="sidebar-nav-icon">
                                            <Icon
                                                size={21}
                                                strokeWidth={1.9}
                                            />
                                        </span>

                                        <span className="sidebar-nav-label">
                                            {item.label}
                                        </span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-footer-avatar">
                    CI
                </div>

                <div className="sidebar-footer-info">
                    <strong>Admin User</strong>
                    <span>Administrator</span>
                </div>

                <span
                    className="sidebar-footer-status"
                    title="Active"
                />
            </div>
        </aside>
    );
}
