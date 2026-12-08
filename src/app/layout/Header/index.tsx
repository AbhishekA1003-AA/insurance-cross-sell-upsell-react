
import { useState } from "react";

import {
    PanelLeftClose,
    PanelLeftOpen,
    Search,
    Bell,
    CircleHelp,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
    Check,
} from "lucide-react";

import "./header.css";

interface HeaderProps {
    isSidebarCollapsed: boolean;
    onToggleSidebar: () => void;
}

export function Header({
    isSidebarCollapsed,
    onToggleSidebar,
}: HeaderProps) {
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showHelp, setShowHelp] = useState(false);

    const closePanels = () => {
        setShowNotifications(false);
        setShowProfile(false);
        setShowHelp(false);
    };

    return (
        <header className="app-header">
            <div className="header-left">
                <button
                    type="button"
                    className="header-icon-button header-menu-button"
                    onClick={onToggleSidebar}
                    aria-label={
                        isSidebarCollapsed
                            ? "Expand sidebar"
                            : "Collapse sidebar"
                    }
                    aria-expanded={!isSidebarCollapsed}
                    title={
                        isSidebarCollapsed
                            ? "Expand sidebar"
                            : "Collapse sidebar"
                    }
                >
                    {isSidebarCollapsed ? (
                        <PanelLeftOpen size={21} />
                    ) : (
                        <PanelLeftClose size={21} />
                    )}
                </button>
            </div>

            <div className="header-search">
                <Search size={19} className="header-search-icon" />

                <input
                    type="search"
                    placeholder="Search customers, policies, segments..."
                    aria-label="Search customers, policies and segments"
                />

                <kbd>Ctrl + K</kbd>
            </div>

            <div className="header-right">
                {/* Notifications */}
                <div className="header-action-wrapper">
                    <button
                        type="button"
                        className={`header-icon-button ${
                            showNotifications ? "selected" : ""
                        }`}
                        aria-label="Notifications"
                        aria-expanded={showNotifications}
                        onClick={() => {
                            setShowNotifications((value) => !value);
                            setShowProfile(false);
                            setShowHelp(false);
                        }}
                    >
                        <Bell size={20} />
                        <span className="header-notification-count">3</span>
                    </button>

                    {showNotifications && (
                        <div className="header-dropdown notification-dropdown">
                            <div className="header-dropdown-heading">
                                <strong>Notifications</strong>
                                <span>3 new</span>
                            </div>

                            <div className="header-notification-item">
                                <span className="notification-dot orange" />
                                <div>
                                    <strong>Evaluation completed</strong>
                                    <p>Your latest evaluation run is complete.</p>
                                    <small>Recently</small>
                                </div>
                            </div>

                            <div className="header-notification-item">
                                <span className="notification-dot blue" />
                                <div>
                                    <strong>Customer data updated</strong>
                                    <p>Customer records have been updated.</p>
                                    <small>Recently</small>
                                </div>
                            </div>

                            <div className="header-notification-item">
                                <span className="notification-dot green" />
                                <div>
                                    <strong>System status</strong>
                                    <p>Platform services are operational.</p>
                                    <small>Recently</small>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="header-dropdown-footer"
                                onClick={() => setShowNotifications(false)}
                            >
                                <Check size={15} />
                                Close notifications
                            </button>
                        </div>
                    )}
                </div>

                {/* Help */}
                <div className="header-action-wrapper">
                    <button
                        type="button"
                        className={`header-icon-button ${
                            showHelp ? "selected" : ""
                        }`}
                        aria-label="Help and support"
                        aria-expanded={showHelp}
                        onClick={() => {
                            setShowHelp((value) => !value);
                            setShowNotifications(false);
                            setShowProfile(false);
                        }}
                    >
                        <CircleHelp size={21} />
                    </button>

                    {showHelp && (
                        <div className="header-dropdown header-help-dropdown">
                            <strong>Help &amp; Support</strong>
                            <p>
                                Need assistance? Contact your platform
                                administrator for support.
                            </p>
                            <button
                                type="button"
                                className="header-dropdown-footer"
                                onClick={() => setShowHelp(false)}
                            >
                                Close
                            </button>
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className="header-action-wrapper">
                    <button
                        type="button"
                        className="header-profile-button"
                        aria-expanded={showProfile}
                        onClick={() => {
                            setShowProfile((value) => !value);
                            setShowNotifications(false);
                            setShowHelp(false);
                        }}
                    >
                        <span className="header-profile-avatar">CI</span>

                        <span className="header-profile-details">
                            <strong>Admin User</strong>
                            <small>Administrator</small>
                        </span>

                        <ChevronDown
                            size={17}
                            className={`header-profile-chevron ${
                                showProfile ? "rotated" : ""
                            }`}
                        />
                    </button>

                    {showProfile && (
                        <div className="header-dropdown header-profile-dropdown">
                            <div className="header-profile-dropdown-user">
                                <span className="header-profile-avatar">CI</span>
                                <div>
                                    <strong>Admin User</strong>
                                    <small>Administrator</small>
                                </div>
                            </div>

                            <div className="header-dropdown-divider" />

                            <button
                                type="button"
                                className="header-profile-menu-item"
                                onClick={closePanels}
                            >
                                <UserRound size={17} />
                                My Profile
                            </button>

                            <button
                                type="button"
                                className="header-profile-menu-item"
                                onClick={closePanels}
                            >
                                <Settings size={17} />
                                Account Settings
                            </button>

                            <div className="header-dropdown-divider" />

                            <button
                                type="button"
                                className="header-profile-menu-item logout"
                                onClick={closePanels}
                            >
                                <LogOut size={17} />
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
