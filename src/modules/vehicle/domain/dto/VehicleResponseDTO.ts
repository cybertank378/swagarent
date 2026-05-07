//Files: src/modules/vehicle/domain/dto/VehicleResponseDTO.ts

import {
    FuelType,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/libs/enums";

/* =========================================================
 VEHICLE
 ========================================================= */

export interface VehicleResponseDTO {
    id: string;
    slug: string;
    name: string;
    subtitle: string;
    type: VehicleType;
    location: string;
    fuel: FuelType;
    transmission: TransmissionType;
    seats: number;
    pricePerDay: number;
    imageBanner: string;
    mileage?: string | null;
    overview: string;
    status: VehicleStatus;
    isFeatured: boolean;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date | null;
}

/* =========================================================
 GALLERY
 ========================================================= */

export interface VehicleGalleryResponseDTO {
    id: string;
    vehicleId: string;
    imageUrl: string;
    sortOrder: number;
    createdAt?: Date;
    updatedAt?: Date | null;
}

/* =========================================================
 FAQ
 ========================================================= */

export interface VehicleFaqResponseDTO {
    id: string;
    vehicleId: string;
    question: string;
    answer: string;
    sortOrder: number;
    createdAt?: Date;
    updatedAt?: Date | null;
}

/* =========================================================
 TERM
 ========================================================= */

export interface VehicleTermResponseDTO {
    id: string;

    vehicleId: string;

    content: string;

    sortOrder: number;

    createdAt?: Date;

    updatedAt?: Date | null;
}

/* =========================================================
 EXCLUDED
 ========================================================= */

export interface VehicleExcludedResponseDTO {
    id: string;

    vehicleId: string;

    content: string;

    sortOrder: number;

    createdAt?: Date;

    updatedAt?: Date | null;
}

/* =========================================================
 COLLECTION
 ========================================================= */

export interface VehicleDetailResponseDTO {
    vehicle: VehicleResponseDTO;
    galleries: ReadonlyArray<VehicleGalleryResponseDTO>;
    faqs: ReadonlyArray<VehicleFaqResponseDTO>;
    terms: ReadonlyArray<VehicleTermResponseDTO>;
    excluded: ReadonlyArray<VehicleExcludedResponseDTO>;
}

/* =========================================================
 ACTION RESPONSE
 ========================================================= */

export interface CreateVehicleResponseDTO {
    vehicle: VehicleResponseDTO;

    message: string;
}

export interface UpdateVehicleResponseDTO {
    vehicle: VehicleResponseDTO;

    message: string;
}

export interface DeleteVehicleResponseDTO {
    success: boolean;

    message: string;
}

/* =========================================================
 UPLOAD RESPONSE
 ========================================================= */

export interface UploadVehicleImageResponseDTO {
    url: string;

    message: string;
}
