// Files: src/modules/profile/presentation/hooks/useProfileApi.ts

"use client";

import { useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type { UpdateProfilePayload } from "@/modules/profile/domain/dto/ProfileRequestDTO";
import type {
    CustomerProfileDTO,
    UploadProfileDocumentResponse,
} from "@/modules/profile/domain/dto/ProfileResponseDTO";

export function useProfileApi() {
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

    const get = (): Promise<CustomerProfileDTO> =>
        execute(async () => {
            const response = await fetch("/api/customer/profile", {
                credentials: "include",
                method: "GET",
            });
            return safeJson<CustomerProfileDTO>(response);
        }, "Gagal memuat profil");

    const update = (payload: UpdateProfilePayload): Promise<CustomerProfileDTO> =>
        execute(async () => {
            const response = await fetch("/api/customer/profile", {
                credentials: "include",
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            return safeJson<CustomerProfileDTO>(response);
        }, "Gagal menyimpan profil");

    const uploadDocument = (file: File): Promise<UploadProfileDocumentResponse> =>
        execute(async () => {
            const formData = new FormData();
            formData.append("file", file);
            const response = await fetch("/api/customer/profile", {
                credentials: "include",
                method: "POST",
                body: formData,
            });
            return safeJson<UploadProfileDocumentResponse>(response);
        }, "Gagal mengunggah dokumen");

    return {
        loading,
        error,
        get,
        update,
        uploadDocument,
    };
}
