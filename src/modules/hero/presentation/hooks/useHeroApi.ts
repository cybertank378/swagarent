// Files: src/modules/hero/presentation/hooks/useHeroApi.ts
"use client";

import { useCallback, useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    CreateHeroRequestDTO,
    HeroResponseDTO,
    UpdateHeroRequestDTO,
} from "@/modules/hero/domain/dto/HeroDTO";

export function useHeroApi() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<ApiError | null>(null);

    const execute = useCallback(
        async <TResponse>(
            fn: () => Promise<TResponse>,
            fallbackMessage: string
        ): Promise<TResponse> => {
            setLoading(true);
            setError(null);
            try {
                return await fn();
            } catch (err: unknown) {
                const apiError = toApiError(err, fallbackMessage);
                setError(apiError);
                throw apiError;
            } finally {
                setLoading(false);
            }
        },
        []
    );

    const findAll = useCallback(
        () =>
            execute(async () => {
                const res = await fetch("/api/heroes", { credentials: "include" });
                return safeJson<HeroResponseDTO[]>(res);
            }, "Gagal memuat slide hero"),
        [execute]
    );

    const create = useCallback(
        (payload: CreateHeroRequestDTO) =>
            execute(async () => {
                const res = await fetch("/api/heroes", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<HeroResponseDTO>(res);
            }, "Gagal menambah slide hero"),
        [execute]
    );

    const update = useCallback(
        (id: string, payload: UpdateHeroRequestDTO) =>
            execute(async () => {
                const res = await fetch(`/api/heroes/${id}`, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<HeroResponseDTO>(res);
            }, "Gagal memperbarui slide hero"),
        [execute]
    );

    const remove = useCallback(
        (id: string) =>
            execute(async () => {
                const res = await fetch(`/api/heroes/${id}`, {
                    method: "DELETE",
                    credentials: "include",
                });
                return safeJson<{ success: boolean; message: string }>(res);
            }, "Gagal menghapus slide hero"),
        [execute]
    );

    return { loading, error, findAll, create, update, remove };
}
