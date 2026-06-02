//Files: src/modules/vehicle/domain/interfaces/VehicleInterface.ts

import type { Result } from "@/core/base/Result";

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

export interface VehicleInterface {
    /* =====================================================
     VEHICLE
    ===================================================== */

    findAll(): Promise<Result<ReadonlyArray<VehicleResponseDTO>>>;

    findById(dto: FindVehicleByIdRequestDTO): Promise<Result<VehicleDetailResponseDTO | null>>;

    findBySlug(dto: FindVehicleBySlugRequestDTO): Promise<Result<VehicleDetailResponseDTO | null>>;

    createVehicle(dto: CreateVehicleRequestDTO): Promise<Result<CreateVehicleResponseDTO>>;

    updateVehicle(dto: UpdateVehicleRequestDTO): Promise<Result<UpdateVehicleResponseDTO>>;

    deleteVehicle(dto: DeleteVehicleRequestDTO): Promise<Result<DeleteVehicleResponseDTO>>;

    updateStatus(dto: UpdateVehicleStatusRequestDTO): Promise<Result<UpdateVehicleResponseDTO>>;

    updateFeatured(dto: UpdateVehicleFeaturedRequestDTO): Promise<Result<UpdateVehicleResponseDTO>>;

    /* =====================================================
     GALLERY
    ===================================================== */

    createGallery(dto: CreateVehicleGalleryRequestDTO): Promise<Result<VehicleGalleryResponseDTO>>;

    deleteGallery(dto: DeleteVehicleGalleryRequestDTO): Promise<Result<void>>;

    /* =====================================================
     FAQ
    ===================================================== */

    createFaq(dto: CreateVehicleFaqRequestDTO): Promise<Result<VehicleFaqResponseDTO>>;

    updateFaq(dto: UpdateVehicleFaqRequestDTO): Promise<Result<VehicleFaqResponseDTO>>;

    deleteFaq(dto: DeleteVehicleFaqRequestDTO): Promise<Result<void>>;

    /* =====================================================
     TERM
    ===================================================== */

    createTerm(dto: CreateVehicleTermRequestDTO): Promise<Result<VehicleTermResponseDTO>>;

    updateTerm(dto: UpdateVehicleTermRequestDTO): Promise<Result<VehicleTermResponseDTO>>;

    deleteTerm(dto: DeleteVehicleTermRequestDTO): Promise<Result<void>>;

    /* =====================================================
     EXCLUDED
    ===================================================== */

    createExcluded(
        dto: CreateVehicleExcludedRequestDTO
    ): Promise<Result<VehicleExcludedResponseDTO>>;

    updateExcluded(
        dto: UpdateVehicleExcludedRequestDTO
    ): Promise<Result<VehicleExcludedResponseDTO>>;

    deleteExcluded(dto: DeleteVehicleExcludedRequestDTO): Promise<Result<void>>;

    /* =====================================================
     UPLOAD
    ===================================================== */

    uploadBanner(
        dto: UploadVehicleBannerRequestDTO
    ): Promise<Result<UploadVehicleImageResponseDTO>>;

    uploadGallery(
        dto: UploadVehicleGalleryRequestDTO
    ): Promise<Result<UploadVehicleImageResponseDTO>>;
}
