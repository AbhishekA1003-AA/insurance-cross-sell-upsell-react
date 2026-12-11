export type SegmentStatus = "active" | "inactive" | "draft";

export interface CreateSegmentPayload {
    title: string;
    name: string;
    code: string;
    description: string;
    status: SegmentStatus;
}

export interface Segment {
    id: string;
    code: string;
    name: string;
    description: string;
    customerCount: number;
    status?: SegmentStatus;
}

export interface SegmentStats {
    totalSegments?: number;
    totalCustomers?: number;
    activeSegments?: number;
    averageCustomersPerSegment?: number;
    [key: string]: unknown;
}

export interface SegmentCustomer {
    customer_id?: string;
    customerId?: string;
    name?: string;
    email?: string;
    mobile?: string;
    [key: string]: unknown;
}

export interface SegmentDetails extends Segment {
    [key: string]: unknown;
}

export interface SegmentInsight {
    [key: string]: unknown;
}

export interface SegmentHistoryItem {
    id?: string | number;
    historyId?: string | number;
    title?: unknown;
    name?: unknown;
    action?: unknown;
    event?: unknown;
    description?: unknown;
    date?: string | number | Date;
    createdAt?: string | number | Date;
    created_at?: string | number | Date;
    timestamp?: string | number | Date;
    [key: string]: unknown;
}

export interface SegmentPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface SegmentListResponse {
    items: Segment[];
    pagination: SegmentPagination;
}

export interface SegmentCustomersResponse {
    customers?: SegmentCustomer[];
    items?: SegmentCustomer[];
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
    pagination?: SegmentPagination;
}

export interface SegmentHistoryResponse {
    segmentId: string;
    history: SegmentHistoryItem[];
}

export interface ApiEnvelope<T> {
    success?: boolean;
    message?: string;
    data?: T;
}

export type ApiResult<T> = T | ApiEnvelope<T>;
