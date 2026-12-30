// Files: src/modules/audit-log/presentation/hooks/useAuditLogApi.ts
"use client";

import { useCallback, useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    AuditLogFilterDTO,
    AuditLogListResponseDTO,
} from "@/modules/audit-log/domain/dto/AuditLogDTO";

export function useAuditLogApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const findPaginated = useCallback(
        async (filter: AuditLogFilterDTO = {}): Promise<AuditLogListResponseDTO> => {
            setLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams();
                if (filter.page) params.set("page", String(filter.page));
                if (filter.limit) params.set("limit", String(filter.limit));
                if (filter.search) params.set("search", filter.search);
                if (filter.module) params.set("module", filter.module);
                if (filter.action) params.set("action", filter.action);

                const query = params.toString();
                const res = await fetch(`/api/audit-logs${query ? `?${query}` : ""}`, {
                    credentials: "include",
                });
                return await safeJson<AuditLogListResponseDTO>(res);
            } catch (err: unknown) {
                const apiError = toApiError(err, "Gagal memuat log audit");
                setError(apiError);
                throw apiError;
            } finally {
                setLoading(false);
            }
        },
        []
    );

    return { loading, error, findPaginated };
}
