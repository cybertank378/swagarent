//Files: src/modules/vehicle/domain/interfaces/VehicleRepositoryInterface.ts

import {
    RepositoryCreateVehicleExcludedRequestDTO,
    RepositoryCreateVehicleFaqRequestDTO,
    RepositoryCreateVehicleGalleryRequestDTO,
    RepositoryCreateVehicleRequestDTO,
    RepositoryCreateVehicleTermRequestDTO,
    RepositoryDeleteVehicleExcludedRequestDTO,
    RepositoryDeleteVehicleFaqRequestDTO,
    RepositoryDeleteVehicleGalleryRequestDTO,
    RepositoryDeleteVehicleRequestDTO,
    RepositoryDeleteVehicleTermRequestDTO,
    RepositoryFindVehicleByIdRequestDTO,
    RepositoryFindVehicleBySlugRequestDTO,
    RepositoryFindVehicleExcludedRequestDTO,
    RepositoryFindVehicleFaqRequestDTO,
    RepositoryFindVehicleGalleryRequestDTO,
    RepositoryFindVehicleTermRequestDTO,
    RepositoryUpdateVehicleExcludedRequestDTO,
    RepositoryUpdateVehicleFaqRequestDTO,
    RepositoryUpdateVehicleRequestDTO,
    RepositoryUpdateVehicleTermRequestDTO,
} from "@/modules/vehicle/domain/dto/VehicleRepositoryRequestDTO";

import { VehicleEntity } from "@/modules/vehicle/domain/entity/VehicleEntity";

import { VehicleGalleryEntity } from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";

import { VehicleFaqEntity } from "@/modules/vehicle/domain/entity/VehicleFaqEntity";

import { VehicleTermEntity } from "@/modules/vehicle/domain/entity/VehicleTermEntity";

import { VehicleExcludedEntity } from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";

export interface VehicleRepositoryInterface {
    /* =====================================================
     VEHICLE
    ===================================================== */

    findAll(): Promise<
        ReadonlyArray<VehicleEntity>
    >;

    findById(
        dto: RepositoryFindVehicleByIdRequestDTO,
    ): Promise<VehicleEntity | null>;

    findBySlug(
        dto: RepositoryFindVehicleBySlugRequestDTO,
    ): Promise<VehicleEntity | null>;

    createVehicle(
        dto: RepositoryCreateVehicleRequestDTO,
    ): Promise<VehicleEntity>;

    updateVehicle(
        dto: RepositoryUpdateVehicleRequestDTO,
    ): Promise<VehicleEntity>;

    deleteVehicle(
        dto: RepositoryDeleteVehicleRequestDTO,
    ): Promise<void>;

    /* =====================================================
     GALLERY
    ===================================================== */

    createGallery(
        dto: RepositoryCreateVehicleGalleryRequestDTO,
    ): Promise<VehicleGalleryEntity>;

    deleteGallery(
        dto: RepositoryDeleteVehicleGalleryRequestDTO,
    ): Promise<void>;

    findGalleryByVehicleId(
        dto: RepositoryFindVehicleGalleryRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleGalleryEntity>
    >;

    /* =====================================================
     FAQ
    ===================================================== */

    createFaq(
        dto: RepositoryCreateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqEntity>;

    updateFaq(
        dto: RepositoryUpdateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqEntity>;

    deleteFaq(
        dto: RepositoryDeleteVehicleFaqRequestDTO,
    ): Promise<void>;

    findFaqByVehicleId(
        dto: RepositoryFindVehicleFaqRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleFaqEntity>
    >;

    /* =====================================================
     TERM
    ===================================================== */

    createTerm(
        dto: RepositoryCreateVehicleTermRequestDTO,
    ): Promise<VehicleTermEntity>;

    updateTerm(
        dto: RepositoryUpdateVehicleTermRequestDTO,
    ): Promise<VehicleTermEntity>;

    deleteTerm(
        dto: RepositoryDeleteVehicleTermRequestDTO,
    ): Promise<void>;

    findTermByVehicleId(
        dto: RepositoryFindVehicleTermRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleTermEntity>
    >;

    /* =====================================================
     EXCLUDED
    ===================================================== */

    createExcluded(
        dto: RepositoryCreateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedEntity>;

    updateExcluded(
        dto: RepositoryUpdateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedEntity>;

    deleteExcluded(
        dto: RepositoryDeleteVehicleExcludedRequestDTO,
    ): Promise<void>;

    findExcludedByVehicleId(
        dto: RepositoryFindVehicleExcludedRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleExcludedEntity>
    >;
}
