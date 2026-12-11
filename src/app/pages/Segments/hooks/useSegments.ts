
import { useQuery } from "@tanstack/react-query";

import { segmentsService } from "../services/segments.service.js";

export const segmentQueryKeys = {
    all: ["segments"] as const,
    list: () => [...segmentQueryKeys.all, "list"] as const,
    stats: () => [...segmentQueryKeys.all, "stats"] as const,
    details: (id: string) =>
        [...segmentQueryKeys.all, "details", id] as const,
    customers: (id: string) =>
        [...segmentQueryKeys.all, "customers", id] as const,
    insights: (id: string) =>
        [...segmentQueryKeys.all, "insights", id] as const,
    history: (id: string) =>
        [...segmentQueryKeys.all, "history", id] as const,
};

export function useSegments() {
    const segmentsQuery = useQuery({
        queryKey: segmentQueryKeys.list(),
        queryFn: segmentsService.getSegments,
    });

    const statsQuery = useQuery({
        queryKey: segmentQueryKeys.stats(),
        queryFn: segmentsService.getStats,
    });

    return {
        segments: segmentsQuery.data ?? [],
        stats: statsQuery.data,

        isLoading: segmentsQuery.isLoading || statsQuery.isLoading,
        isSegmentsLoading: segmentsQuery.isLoading,
        isStatsLoading: statsQuery.isLoading,

        isError: segmentsQuery.isError || statsQuery.isError,
        error: segmentsQuery.error ?? statsQuery.error,

        refetch: async () => {
            await Promise.all([
                segmentsQuery.refetch(),
                statsQuery.refetch(),
            ]);
        },
    };
}
