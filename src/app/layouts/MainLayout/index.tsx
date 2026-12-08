import { useState } from "react";
import { Outlet } from "react-router-dom";

import { Sidebar } from "@/app/layout/Sidebar";
import { Header } from "@/app/layout/Header";
// import { Breadcrumbs } from "@/app/layout/Breadcrumbs/Breadcrumbs";
import { Footer } from "@/app/layout/Footer";

import "./style.css";

export function MainLayout() {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed((current) => !current);
    };

    return (
        <div
            className={`app-layout ${
                isSidebarCollapsed ? "sidebar-collapsed" : ""
            }`}
        >
            <Sidebar isCollapsed={isSidebarCollapsed} />

            <div className="app-main">
                <Header
                    isSidebarCollapsed={isSidebarCollapsed}
                    onToggleSidebar={toggleSidebar}
                />

                <main className="app-content">
                    {/* <Breadcrumbs /> */}

                    <div className="page-container">
                        <Outlet />
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
}
