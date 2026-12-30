// Files: src/modules/destination/presentation/hooks/useDestinationApi.ts

"use client";

import { useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    CreateDestinationRequestDTO,
    DestinationResponseDTO,
    UpdateDestinationRequestDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";

export function useDestinationApi() {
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

    const findAll = (): Promise<ReadonlyArray<DestinationResponseDTO>> =>
        execute(
            () => request<ReadonlyArray<DestinationResponseDTO>>("/api/destinations"),
            "Gagal memuat daftar destinasi"
        );

    const findById = (id: string): Promise<DestinationResponseDTO> =>
        execute(
            () => request<DestinationResponseDTO>(`/api/destinations/${id}`),
            "Destinasi tidak ditemukan"
        );

    const create = (payload: CreateDestinationRequestDTO): Promise<DestinationResponseDTO> =>
        execute(
            () =>
                request<DestinationResponseDTO>("/api/destinations", {
                    method: "POST",
                    body: JSON.stringify(payload),
                }),
            "Gagal menambahkan destinasi"
        );

    const update = (payload: UpdateDestinationRequestDTO): Promise<DestinationResponseDTO> =>
        execute(
            () =>
                request<DestinationResponseDTO>(`/api/destinations/${payload.id}`, {
                    method: "PUT",
                    body: JSON.stringify(payload),
                }),
            "Gagal memperbarui destinasi"
        );

    const remove = (id: string): Promise<{ success: boolean }> =>
        execute(
            () =>
                request<{ success: boolean }>(`/api/destinations/${id}`, {
                    method: "DELETE",
                }),
            "Gagal menghapus destinasi"
        );

    return {
        loading,
        error,
        findAll,
        findById,
        create,
        update,
        remove,
    };
}
