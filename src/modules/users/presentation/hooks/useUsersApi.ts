// Files: src/modules/users/presentation/hooks/useUsersApi.ts

"use client";

import { useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    ListUsersFilterDTO,
    UpdateUserPayload,
} from "@/modules/users/domain/dto/UsersRequestDTO";
import type {
    AdminUserDetail,
    AdminUserListItem,
} from "@/modules/users/domain/dto/UsersResponseDTO";

export function useUsersApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const execute = async <TResponse>(
        callback: () => Promise<TResponse>,
        fallbackMessage: string
    ): Promise<TResponse> => {
        setLoading(true);
        setError(null);

        try {
            return await callback();
        } catch (err: unknown) {
            const apiError = toApiError(err, fallbackMessage);
            setError(apiError);
            throw apiError;
        } finally {
            setLoading(false);
        }
    };

    const request = async <TResponse>(
        input: RequestInfo,
        init?: RequestInit
    ): Promise<TResponse> => {
        const response = await fetch(input, {
            credentials: "include",
            ...init,
            headers: {
                "Content-Type": "application/json",
                ...(init?.headers ?? {}),
            },
        });
        return safeJson<TResponse>(response);
    };

    const list = (filter?: ListUsersFilterDTO): Promise<ReadonlyArray<AdminUserListItem>> => {
        const params = new URLSearchParams();
        if (filter?.role) params.set("role", filter.role);
        if (filter?.search?.trim()) params.set("search", filter.search.trim());
        const query = params.toString();

        return execute(
            () =>
                request<ReadonlyArray<AdminUserListItem>>(`/api/users${query ? `?${query}` : ""}`),
            "Gagal memuat daftar pengguna"
        );
    };

    const findById = (id: string): Promise<AdminUserDetail> =>
        execute(() => request<AdminUserDetail>(`/api/users/${id}`), "Pengguna tidak ditemukan");

    const update = (id: string, payload: UpdateUserPayload): Promise<AdminUserListItem> =>
        execute(
            () =>
                request<AdminUserListItem>(`/api/users/${id}`, {
                    method: "PATCH",
                    body: JSON.stringify(payload),
                }),
            "Gagal memperbarui pengguna"
        );

    return {
        loading,
        error,
        list,
        findById,
        update,
    };
}
