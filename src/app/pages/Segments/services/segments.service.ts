import { segmentApi } from "@/app/services/api/segments/segment.api.js";
import type {
    ApiEnvelope,
    CreateSegmentPayload,
    Segment,
    SegmentCustomer,
    SegmentCustomersResponse,
    SegmentDetails,
    SegmentHistoryItem,
    SegmentInsight,
    SegmentStats,
} from "@/app/pages/Segments/types/segments.types";

interface PaginatedResponse<T> {
    items: T[];
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

function unwrapResponse<T>(response: unknown): T {
    const payload = response as ApiEnvelope<T> | T;

    if (
        payload !== null &&
        typeof payload === "object" &&
        "data" in payload
    ) {
        return (payload as ApiEnvelope<T>).data as T;
    }

    return payload as T;
}

export const segmentsService = {
    async getSegments(): Promise<Segment[]> {
        const response = await segmentApi.getSegments();
        const payload = unwrapResponse<
            PaginatedResponse<Segment> | Segment[]
        >(response.data);

        if (Array.isArray(payload)) {
            return payload;
        }

        if (
            payload &&
            typeof payload === "object" &&
            Array.isArray(payload.items)
        ) {
            return payload.items;
        }

        throw new Error("Invalid segments API response: expected items array.");
    },

    async getStats(): Promise<SegmentStats> {
        const response = await segmentApi.getStats();
        return unwrapResponse<SegmentStats>(response.data);
    },

    async getSegmentById(segmentId: string): Promise<SegmentDetails> {
        const response = await segmentApi.getSegmentById(segmentId);
        return unwrapResponse<SegmentDetails>(response.data);
    },

    async getSegmentCustomers(
        segmentId: string,
    ): Promise<SegmentCustomersResponse | SegmentCustomer[]> {
        const response = await segmentApi.getSegmentCustomers(segmentId);

        return unwrapResponse<
            SegmentCustomersResponse | SegmentCustomer[]
        >(response.data);
    },

    async getSegmentInsights(
        segmentId: string,
    ): Promise<SegmentInsight[] | Record<string, unknown>> {
        const response = await segmentApi.getSegmentInsights(segmentId);

        return unwrapResponse<
            SegmentInsight[] | Record<string, unknown>
        >(response.data);
    },

    async getSegmentHistory(segmentId: string): Promise<SegmentHistoryItem[]> {
        const response = await segmentApi.getSegmentHistory(segmentId);
    
        const payload = unwrapResponse<{
            segmentId: string;
            history: SegmentHistoryItem[];
        }>(response.data);
    
        if (!payload || !Array.isArray(payload.history)) {
            throw new Error(
                "Invalid segment history API response: expected data.history array.",
            );
        }
    
        return payload.history;
    },

    async createSegment(payload: CreateSegmentPayload): Promise<SegmentDetails> {
        const response = await segmentApi.createSegment(payload);
        return unwrapResponse<SegmentDetails>(response.data);
    },
};
