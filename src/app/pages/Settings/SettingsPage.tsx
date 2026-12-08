import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";

import "./SettingsPage.css";

export default function SettingsPage() {
    return (
        <div className="settings-page">
            <PageHeader
                title="Settings"
                description="Application configuration and system information."
            />

            <section className="settings-card">
                <h2>Application Information</h2>

                <div className="settings-information-grid">
                    <SettingItem
                        label="Application"
                        value="Customer Intelligence Platform"
                    />

                    <SettingItem
                        label="Environment"
                        value={import.meta.env.MODE}
                    />

                    <SettingItem
                        label="Frontend"
                        value="React + TypeScript + Vite"
                    />

                    <SettingItem
                        label="Data Management"
                        value="Backend API"
                    />
                </div>
            </section>

            <section className="settings-card">
                <h2>API Configuration</h2>

                <div className="settings-information-grid">
                    <SettingItem
                        label="API Base URL"
                        value={import.meta.env.VITE_API_BASE_URL || "Not configured"}
                    />

                    <SettingItem
                        label="Request Timeout"
                        value="15 seconds"
                    />

                    <SettingItem
                        label="Data Cache"
                        value="React Query"
                    />

                    <SettingItem
                        label="Cache Duration"
                        value="5 minutes"
                    />
                </div>
            </section>

            <section className="settings-card">
                <h2>System Status</h2>

                <div className="settings-status-message">
                    <span className="settings-status-indicator" />

                    <div>
                        <strong>Frontend application initialized</strong>
                        <p>
                            Backend connectivity should be verified through the application
                            APIs.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

function SettingItem({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="settings-item">
            <span>{label}</span>
            <strong>{value}</strong>
        </div>
    );
}