import { apiClient } from "@/services/api/axios.config";
import type { ApiResponse } from "@/services/api/api.types";

export interface Segment {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    ruleIds: string[];
}

export const segmentsApi = {
    getSegments: async (): Promise<Segment[]> => {
        const response = await apiClient.get<ApiResponse<Segment[]>>("/segments");

        return response.data.data;
    },

    getSegmentById: async (segmentId: string): Promise<Segment> => {
        const response = await apiClient.get<ApiResponse<Segment>>(
            `/segments/${segmentId}`,
        );

        return response.data.data;
    },
};