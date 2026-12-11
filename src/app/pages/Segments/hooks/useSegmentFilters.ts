import { useMemo, useState } from "react";

import type { Segment } from "../types/segments.types.js";
import { filterSegments } from "../utils/segment.utils.js";
import { SEGMENT_DEFAULT_PAGE_SIZE } from "../constants/segments.constants.js";

export function useSegmentFilters(
    segments: Segment[],
    pageSize = SEGMENT_DEFAULT_PAGE_SIZE,
) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [page, setPage] = useState(1);

    const filteredSegments = useMemo(
        () => filterSegments(segments, search, status),
        [segments, search, status],
    );

    const totalPages = Math.max(
        1,
        Math.ceil(filteredSegments.length / pageSize),
    );

    const currentPage = Math.min(page, totalPages);

    const paginatedSegments = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;

        return filteredSegments.slice(
            startIndex,
            startIndex + pageSize,
        );
    }, [filteredSegments, currentPage, pageSize]);

    const resetFilters = () => {
        setSearch("");
        setStatus("all");
        setPage(1);
    };

    return {
        search,
        setSearch: (value: string) => {
            setSearch(value);
            setPage(1);
        },
        status,
        setStatus: (value: string) => {
            setStatus(value);
            setPage(1);
        },
        page: currentPage,
        setPage,
        pageSize,
        total: filteredSegments.length,
        totalPages,
        filteredSegments,
        paginatedSegments,
        resetFilters,
    };
}