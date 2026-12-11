
export const SEGMENT_VIEW_MODES = {
    GRID: "grid",
    TABLE: "table",
} as const;

export const SEGMENT_FILTER_OPTIONS = [
    { label: "All Statuses", value: "all" },
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
    { label: "Draft", value: "draft" },
] as const;

export const SEGMENT_DEFAULT_PAGE_SIZE = 10;

export const SEGMENT_STATUS = {
    ACTIVE: "active",
    INACTIVE: "inactive",
    DRAFT: "draft",
} as const;
