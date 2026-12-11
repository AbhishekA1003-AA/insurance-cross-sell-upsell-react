
import { useQuery } from "@tanstack/react-query";

import { segmentsService } from "../services/segments.service.js";
import { segmentQueryKeys } from "./useSegments.js";

export function useSegmentDetails(segmentId?: string) {
    const detailsQuery = useQuery({
        queryKey: segmentQueryKeys.details(segmentId ?? ""),
        queryFn: () => segmentsService.getSegmentById(segmentId!),
        enabled: Boolean(segmentId),
    });

    const insightsQuery = useQuery({
        queryKey: segmentQueryKeys.insights(segmentId ?? ""),
        queryFn: () => segmentsService.getSegmentInsights(segmentId!),
        enabled: Boolean(segmentId),
    });

    const historyQuery = useQuery({
        queryKey: segmentQueryKeys.history(segmentId ?? ""),
        queryFn: () => segmentsService.getSegmentHistory(segmentId!),
        enabled: Boolean(segmentId),
    });

    return {
        segment: detailsQuery.data,
        insights: insightsQuery.data,
        history: historyQuery.data ?? [],

        isLoading:
            detailsQuery.isLoading ||
            insightsQuery.isLoading ||
            historyQuery.isLoading,

        isDetailsLoading: detailsQuery.isLoading,
        isInsightsLoading: insightsQuery.isLoading,
        isHistoryLoading: historyQuery.isLoading,

        isError:
            detailsQuery.isError ||
            insightsQuery.isError ||
            historyQuery.isError,

        error:
            detailsQuery.error ??
            insightsQuery.error ??
            historyQuery.error,

        refetch: async () => {
            await Promise.all([
                detailsQuery.refetch(),
                insightsQuery.refetch(),
                historyQuery.refetch(),
            ]);
        },
    };
}
