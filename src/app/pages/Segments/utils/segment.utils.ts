
import type { Segment } from "../types/segments.types.js";

export function formatSegmentCount(value?: number): string {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return "0";
    }

    return value.toLocaleString("en-IN");
}

export function formatSegmentStatus(status?: string): string {
    if (!status) return "Not provided";

    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
}

export function filterSegments(
    segments: Segment[],
    search: string,
    status: string,
): Segment[] {
    if (!Array.isArray(segments)) {
        return [];
    }

    const searchTerm = search.trim().toLowerCase();

    return segments.filter((segment) => {
        const matchesSearch =
            !searchTerm ||
            (segment.name ?? "").toLowerCase().includes(searchTerm) ||
            (segment.code ?? "").toLowerCase().includes(searchTerm) ||
            (segment.description ?? "").toLowerCase().includes(searchTerm);

        const matchesStatus =
            status === "all" ||
            (segment.status ?? "").toLowerCase() === status.toLowerCase();

        return matchesSearch && matchesStatus;
    });
}

export function getSegmentInitial(segment: Segment): string {
    return segment.code || segment.name?.charAt(0).toUpperCase() || "";
}
