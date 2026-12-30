// Files: src/modules/booking/presentation/hooks/useBookingApi.ts

"use client";

import { useState } from "react";

import { type ApiError, safeJson, toApiError } from "@/core/errors/ApiError";
import type { BookingStatus } from "@/modules/booking/domain/dto/BookingDTO";
import type {
    BookingFilterQueryDTO,
    CreateBookingPayload,
    UploadPaymentProofPayload,
} from "@/modules/booking/domain/dto/BookingRequestDTO";
import type {
    BookingResponseDTO,
    UploadPaymentProofResponse,
} from "@/modules/booking/domain/dto/BookingResponseDTO";

export function useBookingApi() {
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
                ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
                ...(init?.headers ?? {}),
            },
        });
        return safeJson<TResponse>(response);
    };

    const findAll = (params?: BookingFilterQueryDTO) => {
        const search = new URLSearchParams();
        if (params?.status) search.set("status", params.status);
        if (params?.vehicleId) search.set("vehicleId", params.vehicleId);
        const query = search.toString();

        return execute(
            () =>
                request<ReadonlyArray<BookingResponseDTO>>(
                    `/api/booking${query ? `?${query}` : ""}`
                ),
            "Gagal memuat daftar booking"
        );
    };

    const findById = (id: string) =>
        execute(
            () => request<BookingResponseDTO>(`/api/booking/${id}`),
            "Gagal memuat detail booking"
        );

    const create = (payload: CreateBookingPayload) =>
        execute(
            () =>
                request<BookingResponseDTO>("/api/booking", {
                    method: "POST",
                    body: JSON.stringify(payload),
                }),
            "Gagal membuat booking"
        );

    const updateStatus = (id: string, status: BookingStatus) =>
        execute(
            () =>
                request<BookingResponseDTO>(`/api/booking/${id}`, {
                    method: "PATCH",
                    body: JSON.stringify({ status }),
                }),
            "Gagal memperbarui status booking"
        );

    const uploadPaymentProof = (payload: UploadPaymentProofPayload) =>
        execute(async () => {
            const formData = new FormData();
            formData.append("file", payload.file);
            formData.append("method", payload.method);
            if (payload.referenceNo?.trim()) {
                formData.append("referenceNo", payload.referenceNo.trim());
            }

            return request<UploadPaymentProofResponse>(
                `/api/booking/${payload.bookingId}/payment`,
                {
                    method: "POST",
                    body: formData,
                }
            );
        }, "Gagal mengunggah bukti pembayaran");

    return {
        loading,
        error,
        findAll,
        findById,
        create,
        updateStatus,
        uploadPaymentProof,
    };
}
