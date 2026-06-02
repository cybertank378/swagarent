//Files: src/core/utils/PaginationUtils.ts

export function normalizePage(value?: string): number {
    const num = Number(value);
    return !value || isNaN(num) || num <= 0 ? 1 : num;
}

export function normalizeLimit(value?: string): number {
    const num = Number(value);

    if (!value || isNaN(num) || num <= 0) return 10;

    return Math.min(num, 100); // anti abuse
}

export function normalizeSortOrder(value?: string): "asc" | "desc" | undefined {
    if (value === "asc" || value === "desc") return value;
    return undefined;
}
