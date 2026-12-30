// Files: src/modules/role/presentation/hooks/useRoleApi.ts
"use client";

import { useCallback, useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    CreatePermissionRequestDTO,
    CreateRoleRequestDTO,
    PermissionResponseDTO,
    RoleResponseDTO,
    UpdatePermissionRequestDTO,
    UpdateRoleRequestDTO,
} from "@/modules/role/domain/dto/RoleDTO";

export function useRoleApi() {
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

    const findAllRoles = useCallback(
        () =>
            execute(async () => {
                const res = await fetch("/api/roles", { credentials: "include" });
                return safeJson<RoleResponseDTO[]>(res);
            }, "Gagal memuat daftar role"),
        [execute]
    );

    const createRole = useCallback(
        (payload: CreateRoleRequestDTO) =>
            execute(async () => {
                const res = await fetch("/api/roles", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<RoleResponseDTO>(res);
            }, "Gagal menambah role"),
        [execute]
    );

    const updateRole = useCallback(
        (id: string, payload: UpdateRoleRequestDTO) =>
            execute(async () => {
                const res = await fetch(`/api/roles/${id}`, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<RoleResponseDTO>(res);
            }, "Gagal memperbarui role"),
        [execute]
    );

    const deleteRole = useCallback(
        (id: string) =>
            execute(async () => {
                const res = await fetch(`/api/roles/${id}`, {
                    method: "DELETE",
                    credentials: "include",
                });
                return safeJson<{ success: boolean; message: string }>(res);
            }, "Gagal menghapus role"),
        [execute]
    );

    const findAllPermissions = useCallback(
        () =>
            execute(async () => {
                const res = await fetch("/api/permissions", { credentials: "include" });
                return safeJson<PermissionResponseDTO[]>(res);
            }, "Gagal memuat daftar permission"),
        [execute]
    );

    const createPermission = useCallback(
        (payload: CreatePermissionRequestDTO) =>
            execute(async () => {
                const res = await fetch("/api/permissions", {
                    method: "POST",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<PermissionResponseDTO>(res);
            }, "Gagal menambah permission"),
        [execute]
    );

    const updatePermission = useCallback(
        (id: string, payload: UpdatePermissionRequestDTO) =>
            execute(async () => {
                const res = await fetch(`/api/permissions/${id}`, {
                    method: "PATCH",
                    credentials: "include",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload),
                });
                return safeJson<PermissionResponseDTO>(res);
            }, "Gagal memperbarui permission"),
        [execute]
    );

    const deletePermission = useCallback(
        (id: string) =>
            execute(async () => {
                const res = await fetch(`/api/permissions/${id}`, {
                    method: "DELETE",
                    credentials: "include",
                });
                return safeJson<{ success: boolean; message: string }>(res);
            }, "Gagal menghapus permission"),
        [execute]
    );

    return {
        loading,
        error,
        findAllRoles,
        createRole,
        updateRole,
        deleteRole,
        findAllPermissions,
        createPermission,
        updatePermission,
        deletePermission,
    };
}
