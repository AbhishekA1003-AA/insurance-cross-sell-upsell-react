
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    Users,
    Target,
    ShieldCheck,
    Layers,
    TrendingUp,
    RefreshCw,
    CalendarDays,
    ChevronDown,
    Activity,
    Zap,
    ArrowRight,
    AlertTriangle,
    BarChart3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";

import { apiClient } from "@/app/services/api/axios.config";
import { PageHeader } from "@/app/components/common/PageHeader/PageHeader";
import { LoadingState } from "@/app/components/common/LoadingState/LoadingState";
import { ErrorState } from "@/app/components/common/ErrorState/ErrorState";

import "./DashboardPage.css";

interface DashboardSummary {
    totalCustomers: number;
    identifiedCustomers: number;
    targetingOpportunities: number;
    campaignEligible: number;
}

interface SegmentDistribution {
    segmentId: string;
    segmentName: string;
    customerCount: number;
    percentage: number;
}

interface RecentRun {
    id: string;
    status: string;
    date: string;
    customerCount: number;
}

interface DashboardData {
    summary: DashboardSummary;
    segmentDistribution: SegmentDistribution[];
    recentRuns: RecentRun[];
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

const SEGMENT_COLORS = [
    "#F15D30",
    "#2995E8",
    "#8B5CE5",
    "#43B875",
];

// Static comparison values for the UI.
// These will be replaced with API values later.
const KPI_CHANGES = {
    totalCustomers: 2.8,
    identifiedCustomers: -1.4,
    targetingOpportunities: 4.1,
    campaignEligible: -0.8,
};

// Static illustrative trend data.
// Replace with historical API data when available.
const TREND_DATA = [
    { date: "1 Jan", total: 1100000, identified: 880000 },
    { date: "5 Jan", total: 1125000, identified: 895000 },
    { date: "10 Jan", total: 1160000, identified: 925000 },
    { date: "15 Jan", total: 1190000, identified: 945000 },
    { date: "20 Jan", total: 1220000, identified: 960000 },
    { date: "25 Jan", total: 1240000, identified: 975000 },
    { date: "30 Jan", total: 1270000, identified: 990000 },
];

const formatNumber = (value?: number) =>
    Number(value ?? 0).toLocaleString("en-IN");

const formatDate = (value: string) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(date);
};

const formatIndianAxis = (value: number) => {
    if (value >= 100000) {
        return `${(value / 100000).toFixed(0)},00,000`;
    }

    return formatNumber(value);
};

function MetricCard({
    title,
    value,
    change,
    icon: Icon,
    accent,
}: {
    title: string;
    value: number;
    change: number;
    icon: LucideIcon;
    accent: string;
}) {
    const isPositive = change >= 0;

    return (
        <article className={`dashboard-metric-card ${accent}`}>
            <div className="dashboard-metric-icon">
                <Icon size={25} strokeWidth={2} />
            </div>

            <div className="dashboard-metric-content">
                <span className="dashboard-metric-label">{title}</span>

                <div className="dashboard-metric-value-row">
                    <strong className="dashboard-metric-value">
                        {formatNumber(value)}
                    </strong>

                    <div className="dashboard-metric-trend">
                        <span
                            className={`dashboard-trend-badge ${
                                isPositive ? "positive" : "negative"
                            }`}
                        >
                            <span className="dashboard-trend-arrow">
                                {isPositive ? "↑" : "↓"}
                            </span>
                            {Math.abs(change).toFixed(1)}%
                        </span>

                        <span className="dashboard-trend-caption">
                            vs. previous period
                        </span>
                    </div>
                </div>
            </div>
        </article>
    );
}

function CustomerTrendChart() {
    return (
        <div className="dashboard-chart-container">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                    data={TREND_DATA}
                    margin={{ top: 10, right: 8, left: 8, bottom: 0 }}
                >
                    <defs>
                        <linearGradient
                            id="totalGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop offset="0%" stopColor="#F15D30" stopOpacity={0.18} />
                            <stop offset="100%" stopColor="#F15D30" stopOpacity={0.01} />
                        </linearGradient>

                        <linearGradient
                            id="identifiedGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop offset="0%" stopColor="#F6B49D" stopOpacity={0.16} />
                            <stop offset="100%" stopColor="#F6B49D" stopOpacity={0.01} />
                        </linearGradient>
                    </defs>

                    <CartesianGrid
                        stroke="#EDF0F3"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#687386", fontSize: 11 }}
                        dy={10}
                    />

                    <YAxis
                        domain={[800000, 1400000]}
                        ticks={[
                            800000,
                            900000,
                            1000000,
                            1100000,
                            1200000,
                            1300000,
                            1400000,
                        ]}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={formatIndianAxis}
                        tick={{ fill: "#687386", fontSize: 11 }}
                        width={76}
                    />

                    <Tooltip
                        formatter={(value, name) => [
                            formatNumber(Number(value)),
                            name === "total"
                                ? "Total Customers"
                                : "Identified Customers",
                        ]}
                        contentStyle={{
                            borderRadius: 8,
                            border: "1px solid #E8EBEF",
                            fontSize: 12,
                        }}
                    />

                    <Area
                        type="monotone"
                        dataKey="total"
                        name="total"
                        stroke="#F15D30"
                        strokeWidth={2.5}
                        fill="url(#totalGradient)"
                        dot={{
                            r: 3,
                            fill: "#FFFFFF",
                            stroke: "#F15D30",
                            strokeWidth: 2,
                        }}
                        activeDot={{ r: 5 }}
                    />

                    <Area
                        type="monotone"
                        dataKey="identified"
                        name="identified"
                        stroke="#F4B092"
                        strokeWidth={2.5}
                        fill="url(#identifiedGradient)"
                        dot={{
                            r: 3,
                            fill: "#FFFFFF",
                            stroke: "#F4B092",
                            strokeWidth: 2,
                        }}
                        activeDot={{ r: 5 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

function SegmentChart({
    segments,
    totalCustomers,
}: {
    segments: SegmentDistribution[];
    totalCustomers: number;
}) {
    const chartData = segments.map((segment) => ({
        name: segment.segmentName,
        value: Number(segment.customerCount) || 0,
    }));

    return (
        <div className="dashboard-segment-layout">
            <div className="dashboard-donut-wrapper">
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius="65%"
                                outerRadius="91%"
                                paddingAngle={2}
                                stroke="none"
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={
                                            SEGMENT_COLORS[
                                                index % SEGMENT_COLORS.length
                                            ]
                                        }
                                    />
                                ))}
                            </Pie>

                            <Tooltip
                                formatter={(value) =>
                                    formatNumber(Number(value))
                                }
                            />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="dashboard-chart-empty">
                        No segment data
                    </div>
                )}

                <div className="dashboard-donut-center">
                    <strong>{formatNumber(totalCustomers)}</strong>
                    <span>Customers</span>
                </div>
            </div>

            <div className="dashboard-segment-legend">
                {segments.map((segment, index) => (
                    <div
                        className="dashboard-segment-legend-item"
                        key={segment.segmentId}
                    >
                        <span
                            className="dashboard-legend-dot"
                            style={{
                                backgroundColor:
                                    SEGMENT_COLORS[
                                        index % SEGMENT_COLORS.length
                                    ],
                            }}
                        />

                        <span className="dashboard-legend-name">
                            {segment.segmentName}
                        </span>

                        <strong>
                            {formatNumber(segment.customerCount)}
                        </strong>

                        <span className="dashboard-legend-percentage">
                            {Number(segment.percentage ?? 0).toLocaleString(
                                "en-IN",
                            )}%
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function RecentRuns({ runs }: { runs: RecentRun[] }) {
    return (
        <div className="dashboard-table-wrapper">
            <table className="dashboard-runs-table">
                <thead>
                    <tr>
                        <th>Run ID</th>
                        <th>Run Date</th>
                        <th>Status</th>
                        <th>Customers Processed</th>
                    </tr>
                </thead>

                <tbody>
                    {runs.length === 0 ? (
                        <tr>
                            <td colSpan={4} className="dashboard-table-empty">
                                No evaluation runs available
                            </td>
                        </tr>
                    ) : (
                        runs.map((run) => {
                            const status = run.status.toLowerCase();

                            const statusClass =
                                status === "completed"
                                    ? "success"
                                    : status === "failed"
                                      ? "failed"
                                      : "pending";

                            return (
                                <tr key={run.id}>
                                    <td>
                                        <strong className="dashboard-run-id">
                                            {run.id}
                                        </strong>
                                    </td>

                                    <td>{formatDate(run.date)}</td>

                                    <td>
                                        <span
                                            className={`dashboard-status ${statusClass}`}
                                        >
                                            <span />
                                            {run.status}
                                        </span>
                                    </td>

                                    <td className="dashboard-customer-count">
                                        {formatNumber(run.customerCount)}
                                    </td>
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default function DashboardPage() {
    const [dateRange, setDateRange] = useState("30");
    const [customStartDate, setCustomStartDate] = useState("");
    const [customEndDate, setCustomEndDate] = useState("");
    const [showCustomDates, setShowCustomDates] = useState(false);

    const dashboardQuery = useQuery({
        queryKey: ["dashboard"],
        queryFn: async () => {
            const response = await apiClient.get<ApiResponse<DashboardData>>(
                "/dashboard",
            );

            if (!response.data.success || !response.data.data?.summary) {
                throw new Error("Invalid dashboard response");
            }

            return response.data.data;
        },
    });

    const data = dashboardQuery.data;

    if (dashboardQuery.isLoading) {
        return <LoadingState message="Loading dashboard..." />;
    }

    if (dashboardQuery.isError || !data) {
        return (
            <ErrorState
                title="Unable to load dashboard"
                message="Please check the backend connection and try again."
                onRetry={() => void dashboardQuery.refetch()}
            />
        );
    }

    const summary = data.summary;
    const segments = data.segmentDistribution ?? [];
    const runs = data.recentRuns ?? [];

    const insights = [
        {
            icon: TrendingUp,
            accent: "green",
            text: `${formatNumber(summary.campaignEligible)} customers are currently campaign eligible.`,
        },
        {
            icon: Users,
            accent: "purple",
            text: `${formatNumber(summary.targetingOpportunities)} targeting opportunities identified.`,
        },
        {
            icon: Layers,
            accent: "blue",
            text: `${segments.map((segment) => segment.segmentName).join(" and ") || "Customer segments"} are available for analysis.`,
        },
        {
            icon: AlertTriangle,
            accent: "orange",
            text: `${formatNumber(summary.identifiedCustomers)} customers have identified gaps.`,
        },
    ];

    return (
        <div className="dashboard-page">
            <PageHeader
                title="Dashboard"
                description="Customer intelligence overview"
                actions={
                    <div className="dashboard-toolbar">
                        <div className="dashboard-date-control">
                            <CalendarDays size={17} />

                            <select
                                value={dateRange}
                                onChange={(event) => {
                                    setDateRange(event.target.value);
                                    setShowCustomDates(
                                        event.target.value === "custom",
                                    );
                                }}
                                aria-label="Dashboard date range"
                            >
                                <option value="7">Last 7 Days</option>
                                <option value="30">Last 30 Days</option>
                                <option value="90">Last 90 Days</option>
                                <option value="custom">Custom Range</option>
                            </select>

                            <ChevronDown size={15} />
                        </div>

                        <button
                            className="dashboard-refresh-button"
                            type="button"
                            onClick={() => void dashboardQuery.refetch()}
                            disabled={dashboardQuery.isFetching}
                            aria-label="Refresh dashboard"
                        >
                            <RefreshCw
                                size={15}
                                className={
                                    dashboardQuery.isFetching ? "spinning" : ""
                                }
                            />
                            {dashboardQuery.isFetching
                                ? "Refreshing..."
                                : "Refresh"}
                        </button>
                    </div>
                }
            />

            {showCustomDates && (
                <div className="dashboard-custom-date-panel">
                    <label>
                        From
                        <input
                            type="date"
                            value={customStartDate}
                            onChange={(event) =>
                                setCustomStartDate(event.target.value)
                            }
                        />
                    </label>

                    <label>
                        To
                        <input
                            type="date"
                            value={customEndDate}
                            min={customStartDate || undefined}
                            onChange={(event) =>
                                setCustomEndDate(event.target.value)
                            }
                        />
                    </label>
                </div>
            )}

            <section className="dashboard-metrics-grid">
                <MetricCard
                    title="Total Customers"
                    value={summary.totalCustomers}
                    change={KPI_CHANGES.totalCustomers}
                    icon={Users}
                    accent="orange"
                />

                <MetricCard
                    title="Identified Customers"
                    value={summary.identifiedCustomers}
                    change={KPI_CHANGES.identifiedCustomers}
                    icon={Target}
                    accent="blue"
                />

                <MetricCard
                    title="Targeting Opportunities"
                    value={summary.targetingOpportunities}
                    change={KPI_CHANGES.targetingOpportunities}
                    icon={Layers}
                    accent="purple"
                />

                <MetricCard
                    title="Campaign Eligible"
                    value={summary.campaignEligible}
                    change={KPI_CHANGES.campaignEligible}
                    icon={ShieldCheck}
                    accent="green"
                />
            </section>

            <section className="dashboard-charts-grid">
                <div className="dashboard-panel dashboard-trend-panel">
                    <div className="dashboard-panel-header">
                        <div className="dashboard-panel-title">
                            <TrendingUp size={21} />
                            <h2>Customer Trend</h2>
                        </div>

                        <div className="dashboard-chart-legend">
                            <span>
                                <i className="legend-total" />
                                Total Customers
                            </span>
                            <span>
                                <i className="legend-identified" />
                                Identified Customers
                            </span>
                        </div>
                    </div>

                    <CustomerTrendChart />

                    <p className="dashboard-chart-note">
                        Illustrative trend data — historical values are not
                        yet provided by the API.
                    </p>
                </div>

                <div className="dashboard-panel dashboard-segments-panel">
                    <div className="dashboard-panel-header">
                        <div className="dashboard-panel-title">
                            <Activity size={21} />
                            <h2>Customer Segments</h2>
                        </div>
                    </div>

                    <SegmentChart
                        segments={segments}
                        totalCustomers={summary.totalCustomers}
                    />
                </div>
            </section>

            <section className="dashboard-bottom-grid">
                <div className="dashboard-panel dashboard-runs-panel">
                    <div className="dashboard-panel-header">
                        <div className="dashboard-panel-title">
                            <Zap size={21} />
                            <h2>Recent Evaluation Runs</h2>
                        </div>

                        <button
                            type="button"
                            className="dashboard-view-all"
                            onClick={() => {
                                window.location.href = "/evaluation-runs";
                            }}
                        >
                            View All <ArrowRight size={15} />
                        </button>
                    </div>

                    <RecentRuns runs={runs} />
                </div>

                <div className="dashboard-panel dashboard-insights-panel">
                    <div className="dashboard-panel-header">
                        <div className="dashboard-panel-title">
                            <BarChart3 size={21} />
                            <h2>Key Insights</h2>
                        </div>
                    </div>

                    <div className="dashboard-insights-list">
                        {insights.map((insight, index) => {
                            const Icon = insight.icon;

                            return (
                                <div
                                    className="dashboard-insight-item"
                                    key={index}
                                >
                                    <div
                                        className={`dashboard-insight-icon ${insight.accent}`}
                                    >
                                        <Icon size={17} />
                                    </div>

                                    <p>{insight.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}
