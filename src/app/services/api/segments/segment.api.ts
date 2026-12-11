import { apiClient } from "@/app/services/api/axios.config";
import type { CreateSegmentPayload } from "@/app/pages/Segments/types/segments.types";

const BASE_URL = "/segments";

export const segmentApi = {
    getSegments: () => apiClient.get(BASE_URL),
    getStats: () => apiClient.get(`${BASE_URL}/stats`),
    getSegmentById: (segmentId: string) => apiClient.get(`${BASE_URL}/${encodeURIComponent(segmentId)}`),
    getSegmentCustomers: (segmentId: string) => apiClient.get(`${BASE_URL}/${encodeURIComponent(segmentId)}/customers`),
    getSegmentInsights: (segmentId: string) => apiClient.get(`${BASE_URL}/${encodeURIComponent(segmentId)}/insights`),
    getSegmentHistory: (segmentId: string) => apiClient.get(`${BASE_URL}/${encodeURIComponent(segmentId)}/history`),
    createSegment: (payload: CreateSegmentPayload) => apiClient.post(BASE_URL, payload),
};
