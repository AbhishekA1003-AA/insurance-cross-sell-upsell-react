import { useQuery } from "@tanstack/react-query";

import { segmentsService } from "../services/segments.service.js";
import { segmentQueryKeys } from "./useSegments.js";

export function useSegmentCustomers(segmentId?: string) {
    const query = useQuery({
        queryKey: segmentQueryKeys.customers(segmentId ?? ""),
        queryFn: () => segmentsService.getSegmentCustomers(segmentId!),
        enabled: Boolean(segmentId),
    });

    const response = query.data;

    const customers = Array.isArray(response)
        ? response
        : response?.customers ?? response?.items ?? [];

    const total = Array.isArray(response)
        ? response.length
        : response?.pagination?.total ??
          response?.total ??
          customers.length;

    return {
        customers,
        total,
        pagination: Array.isArray(response)
            ? undefined
            : {
                  page: response?.pagination?.page ?? response?.page,
                  limit: response?.pagination?.limit ?? response?.limit,
                  totalPages:
                      response?.pagination?.totalPages ??
                      response?.totalPages,
              },
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
    };
}