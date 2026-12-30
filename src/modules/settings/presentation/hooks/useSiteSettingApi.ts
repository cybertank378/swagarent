// Files: src/modules/settings/presentation/hooks/useSiteSettingApi.ts

"use client";

import { useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type {
    SiteSettingDTO,
    UpdateSiteSettingRequestDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";

export function useSiteSettingApi() {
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

    const get = (): Promise<SiteSettingDTO> =>
        execute(async () => {
            const response = await fetch("/api/settings", {
                credentials: "include",
                method: "GET",
            });
            return safeJson<SiteSettingDTO>(response);
        }, "Gagal memuat pengaturan situs");

    const update = (payload: UpdateSiteSettingRequestDTO): Promise<SiteSettingDTO> =>
        execute(async () => {
            const response = await fetch("/api/settings", {
                credentials: "include",
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });
            return safeJson<SiteSettingDTO>(response);
        }, "Gagal menyimpan pengaturan situs");

    return {
        loading,
        error,
        get,
        update,
    };
}
