// Files: src/modules/menu/presentation/hooks/useMenuApi.ts
"use client";

import { useCallback, useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    CreateMenuRequestDTO,
    MenuResponseDTO,
    UpdateMenuRequestDTO,
} from "@/modules/menu/domain/dto/MenuDTO";

export function useMenuApi() {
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
                const res = await fetch("/api/menus", { credentials: "include" });
                return safeJson<MenuResponseDTO[]>(res);
            }, "Gagal memuat daftar menu"),
        [execute]
    );

    const create = useCallback(
        (payload: CreateMenuRequestDTO) =>
            execute(async () => {
                const res = await fetch("/api/menus", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<MenuResponseDTO>(res);
            }, "Gagal menambah menu"),
        [execute]
    );

    const update = useCallback(
        (id: string, payload: UpdateMenuRequestDTO) =>
            execute(async () => {
                const res = await fetch(`/api/menus/${id}`, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<MenuResponseDTO>(res);
            }, "Gagal memperbarui menu"),
        [execute]
    );

    const remove = useCallback(
        (id: string) =>
            execute(async () => {
                const res = await fetch(`/api/menus/${id}`, {
                    method: "DELETE",
                    credentials: "include",
                });
                return safeJson<{ success: boolean; message: string }>(res);
            }, "Gagal menghapus menu"),
        [execute]
    );

    return { loading, error, findAll, create, update, remove };
}
