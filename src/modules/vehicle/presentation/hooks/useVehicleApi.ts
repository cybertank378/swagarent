//Files: src/modules/vehicle/presentation/hooks/useVehicleApi.ts

"use client";

import { useCallback, useState } from "react";

import { type ApiError, parseError, safeJson, toApiError } from "@/core/errors/ApiError";

import type {
    CreateVehicleExcludedRequestDTO,
    CreateVehicleFaqRequestDTO,
    CreateVehicleGalleryRequestDTO,
    CreateVehicleRequestDTO,
    CreateVehicleTermRequestDTO,
    DeleteVehicleExcludedRequestDTO,
    DeleteVehicleFaqRequestDTO,
    DeleteVehicleGalleryRequestDTO,
    DeleteVehicleRequestDTO,
    DeleteVehicleTermRequestDTO,
    FindVehicleByIdRequestDTO,
    FindVehicleBySlugRequestDTO,
    UpdateVehicleExcludedRequestDTO,
    UpdateVehicleFaqRequestDTO,
    UpdateVehicleFeaturedRequestDTO,
    UpdateVehicleRequestDTO,
    UpdateVehicleStatusRequestDTO,
    UpdateVehicleTermRequestDTO,
    UploadVehicleBannerRequestDTO,
    UploadVehicleGalleryRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRequestDTO";

import type {
    CreateVehicleResponseDTO,
    DeleteVehicleResponseDTO,
    UpdateVehicleResponseDTO,
    UploadVehicleImageResponseDTO,
    VehicleDetailResponseDTO,
    VehicleExcludedResponseDTO,
    VehicleFaqResponseDTO,
    VehicleGalleryResponseDTO,
    VehicleResponseDTO,
    VehicleTermResponseDTO,
} from "@/modules/vehicle/domain/dto/VehicleResponseDTO";

/* =========================================================
 HOOK
 ========================================================= */

export function useVehicleApi() {
    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<ApiError | null>(null);

    const clearError = useCallback(() => setError(null), []);

    /* =========================================================
     INTERNAL REQUEST
     ========================================================= */

    const request = useCallback(
        async <TResponse>(input: RequestInfo, init?: RequestInit): Promise<TResponse> => {
            const response = await fetch(input, {
                credentials: "include",

                ...init,

                headers: {
                    ...(init?.body instanceof FormData
                        ? {}
                        : {
                              "Content-Type": "application/json",
                          }),

                    ...(init?.headers ?? {}),
                },
            });

            return safeJson<TResponse>(response);
        },
        []
    );

    /* =========================================================
     EXECUTE WRAPPER
     ========================================================= */

    const execute = useCallback(
        async <TResponse>(
            callback: () => Promise<TResponse>,
            fallbackMessage: string
        ): Promise<TResponse> => {
            setLoading(true);

            clearError();

            try {
                return await callback();
            } catch (err: unknown) {
                const apiError = toApiError(err, fallbackMessage);

                setError(apiError);

                throw apiError;
            } finally {
                setLoading(false);
            }
        },
        [clearError]
    );

    /* =========================================================
     VEHICLE
     ========================================================= */

    const findAll = useCallback(async (): Promise<ReadonlyArray<VehicleResponseDTO>> => {
        return execute(
            () =>
                request<ReadonlyArray<VehicleResponseDTO>>("/api/vehicle", {
                    method: "GET",
                }),

            "Gagal mengambil kendaraan"
        );
    }, [execute, request]);

    const findById = async (
        payload: FindVehicleByIdRequestDTO
    ): Promise<VehicleDetailResponseDTO> => {
        return execute(
            () =>
                request<VehicleDetailResponseDTO>(`/api/vehicle/${payload.id}`, {
                    method: "GET",
                }),

            "Gagal mengambil detail kendaraan"
        );
    };

    const findBySlug = async (
        payload: FindVehicleBySlugRequestDTO
    ): Promise<VehicleDetailResponseDTO> => {
        return execute(
            () =>
                request<VehicleDetailResponseDTO>(`/api/vehicle/slug/${payload.slug}`, {
                    method: "GET",
                }),

            "Gagal mengambil kendaraan"
        );
    };

    const createVehicle = async (
        payload: CreateVehicleRequestDTO
    ): Promise<CreateVehicleResponseDTO> => {
        return execute(
            () =>
                request<CreateVehicleResponseDTO>("/api/vehicle", {
                    method: "POST",

                    body: JSON.stringify(payload),
                }),

            "Gagal membuat kendaraan"
        );
    };

    const updateVehicle = async (
        payload: UpdateVehicleRequestDTO
    ): Promise<UpdateVehicleResponseDTO> => {
        return execute(
            () =>
                request<UpdateVehicleResponseDTO>(`/api/vehicle/${payload.id}`, {
                    method: "PUT",

                    body: JSON.stringify(payload),
                }),

            "Gagal memperbarui kendaraan"
        );
    };

    const deleteVehicle = async (
        payload: DeleteVehicleRequestDTO
    ): Promise<DeleteVehicleResponseDTO> => {
        return execute(
            () =>
                request<DeleteVehicleResponseDTO>(`/api/vehicle/${payload.id}`, {
                    method: "DELETE",
                }),

            "Gagal menghapus kendaraan"
        );
    };

    const updateStatus = async (
        payload: UpdateVehicleStatusRequestDTO
    ): Promise<UpdateVehicleResponseDTO> => {
        return execute(
            () =>
                request<UpdateVehicleResponseDTO>("/api/vehicle/status", {
                    method: "PATCH",

                    body: JSON.stringify(payload),
                }),

            "Gagal update status kendaraan"
        );
    };

    const updateFeatured = async (
        payload: UpdateVehicleFeaturedRequestDTO
    ): Promise<UpdateVehicleResponseDTO> => {
        return execute(
            () =>
                request<UpdateVehicleResponseDTO>("/api/vehicle/featured", {
                    method: "PATCH",

                    body: JSON.stringify(payload),
                }),

            "Gagal update featured kendaraan"
        );
    };

    /* =========================================================
     UPLOAD
     ========================================================= */

    const uploadBanner = async (
        payload: UploadVehicleBannerRequestDTO
    ): Promise<UploadVehicleImageResponseDTO> => {
        return execute(
            async () => {
                const formData = new FormData();

                formData.append("file", payload.file);

                return request<UploadVehicleImageResponseDTO>("/api/vehicle/upload-banner", {
                    method: "POST",

                    body: formData,
                });
            },

            "Gagal upload banner"
        );
    };

    const uploadGallery = async (
        payload: UploadVehicleGalleryRequestDTO
    ): Promise<UploadVehicleImageResponseDTO> => {
        return execute(
            async () => {
                const formData = new FormData();

                formData.append("vehicleId", payload.vehicleId);

                formData.append("file", payload.file);

                if (payload.sortOrder !== undefined) {
                    formData.append("sortOrder", String(payload.sortOrder));
                }

                return request<UploadVehicleImageResponseDTO>("/api/vehicle/upload-gallery", {
                    method: "POST",

                    body: formData,
                });
            },

            "Gagal upload gallery"
        );
    };

    /* =========================================================
     GALLERY
     ========================================================= */

    const createGallery = async (
        payload: CreateVehicleGalleryRequestDTO
    ): Promise<VehicleGalleryResponseDTO> => {
        return execute(
            () =>
                request<VehicleGalleryResponseDTO>("/api/vehicle/gallery", {
                    method: "POST",

                    body: JSON.stringify(payload),
                }),

            "Gagal membuat gallery"
        );
    };

    const deleteGallery = async (payload: DeleteVehicleGalleryRequestDTO): Promise<void> => {
        return execute(
            () =>
                request<void>("/api/vehicle/gallery", {
                    method: "DELETE",

                    body: JSON.stringify(payload),
                }),

            "Gagal menghapus gallery"
        );
    };

    /* =========================================================
     FAQ
     ========================================================= */

    const createFaq = async (
        payload: CreateVehicleFaqRequestDTO
    ): Promise<VehicleFaqResponseDTO> => {
        return execute(
            () =>
                request<VehicleFaqResponseDTO>("/api/vehicle/faq", {
                    method: "POST",

                    body: JSON.stringify(payload),
                }),

            "Gagal membuat FAQ"
        );
    };

    const updateFaq = async (
        payload: UpdateVehicleFaqRequestDTO
    ): Promise<VehicleFaqResponseDTO> => {
        return execute(
            () =>
                request<VehicleFaqResponseDTO>("/api/vehicle/faq", {
                    method: "PUT",

                    body: JSON.stringify(payload),
                }),

            "Gagal update FAQ"
        );
    };

    const deleteFaq = async (payload: DeleteVehicleFaqRequestDTO): Promise<void> => {
        return execute(
            () =>
                request<void>("/api/vehicle/faq", {
                    method: "DELETE",

                    body: JSON.stringify(payload),
                }),

            "Gagal menghapus FAQ"
        );
    };

    /* =========================================================
     TERM
     ========================================================= */

    const createTerm = async (
        payload: CreateVehicleTermRequestDTO
    ): Promise<VehicleTermResponseDTO> => {
        return execute(
            () =>
                request<VehicleTermResponseDTO>("/api/vehicle/term", {
                    method: "POST",

                    body: JSON.stringify(payload),
                }),

            "Gagal membuat term"
        );
    };

    const updateTerm = async (
        payload: UpdateVehicleTermRequestDTO
    ): Promise<VehicleTermResponseDTO> => {
        return execute(
            () =>
                request<VehicleTermResponseDTO>("/api/vehicle/term", {
                    method: "PUT",

                    body: JSON.stringify(payload),
                }),

            "Gagal update term"
        );
    };

    const deleteTerm = async (payload: DeleteVehicleTermRequestDTO): Promise<void> => {
        return execute(
            () =>
                request<void>("/api/vehicle/term", {
                    method: "DELETE",

                    body: JSON.stringify(payload),
                }),

            "Gagal menghapus term"
        );
    };

    /* =========================================================
     EXCLUDED
     ========================================================= */

    const createExcluded = async (
        payload: CreateVehicleExcludedRequestDTO
    ): Promise<VehicleExcludedResponseDTO> => {
        return execute(
            () =>
                request<VehicleExcludedResponseDTO>("/api/vehicle/excluded", {
                    method: "POST",

                    body: JSON.stringify(payload),
                }),

            "Gagal membuat excluded"
        );
    };

    const updateExcluded = async (
        payload: UpdateVehicleExcludedRequestDTO
    ): Promise<VehicleExcludedResponseDTO> => {
        return execute(
            () =>
                request<VehicleExcludedResponseDTO>("/api/vehicle/excluded", {
                    method: "PUT",

                    body: JSON.stringify(payload),
                }),

            "Gagal update excluded"
        );
    };

    const deleteExcluded = async (payload: DeleteVehicleExcludedRequestDTO): Promise<void> => {
        return execute(
            () =>
                request<void>("/api/vehicle/excluded", {
                    method: "DELETE",

                    body: JSON.stringify(payload),
                }),

            "Gagal menghapus excluded"
        );
    };

    /* =========================================================
     RETURN
     ========================================================= */

    return {
        loading,
        error,
        clearError,

        findAll,
        findById,
        findBySlug,
        createVehicle,
        updateVehicle,
        deleteVehicle,
        updateStatus,
        updateFeatured,

        uploadBanner,
        uploadGallery,

        createGallery,
        deleteGallery,

        createFaq,
        updateFaq,
        deleteFaq,

        createTerm,
        updateTerm,
        deleteTerm,

        createExcluded,
        updateExcluded,
        deleteExcluded,
    };
}
