//Files: src/core/pagination/Pagination.ts
export interface PaginationParams {
    page: number;
    limit: number;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export function createPaginationMeta(page: number, limit: number, total: number): PaginationMeta {
    return {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
    };
}

export interface BasePaginationParams extends PaginationParams {
    search?: string;
    sortBy?: string;
    sortOrder?: "asc" | "desc";
    filters?: Record<string, unknown>;
}

export interface BasePaginationResponse<T> {
    data: ReadonlyArray<T>;
    meta: PaginationMeta;
}
