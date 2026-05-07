//Files: src/modules/vehicle/infrastructure/validators/VehicleValidator.ts
// src/modules/vehicle/infrastructure/validators/VehicleValidator.ts

import { z } from "zod";

import {
    FuelType,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/libs/enums";

/* =========================================================
 HELPERS
 ========================================================= */

const fileSchema =
    z.instanceof(File, {
        message:
            "File wajib diisi",
    });

const optionalSortOrderSchema =
    z.coerce
        .number()
        .int()
        .min(0)
        .optional();

/* =========================================================
 VEHICLE
 ========================================================= */

export const CreateVehicleSchema =
    z.object({
        name: z
            .string()
            .min(
                3,
                "Nama kendaraan minimal 3 karakter",
            ),

        subtitle: z
            .string()
            .min(
                3,
                "Subtitle minimal 3 karakter",
            ),

        type: z.nativeEnum(
            VehicleType,
        ),

        location: z
            .string()
            .min(
                3,
                "Lokasi wajib diisi",
            ),

        fuel: z.nativeEnum(
            FuelType,
        ),

        transmission:
            z.nativeEnum(
                TransmissionType,
            ),

        seats: z
            .number()
            .int()
            .min(
                1,
                "Jumlah kursi minimal 1",
            ),

        pricePerDay: z
            .number()
            .int()
            .min(
                0,
                "Harga tidak valid",
            ),

        imageBanner:
            z.string().min(
                1,
                "Gambar banner wajib diisi",
            ),

        mileage:
            z.string().optional(),

        overview: z
            .string()
            .min(
                10,
                "Overview terlalu pendek",
            ),

        status:
            z.nativeEnum(
                VehicleStatus,
            ).optional(),

        isFeatured:
            z.boolean().optional(),

        isActive:
            z.boolean().optional(),
    });

export const UpdateVehicleSchema =
    z.object({
        id: z.uuid(),

        name: z
            .string()
            .min(3),

        subtitle:
            z.string(),

        type: z.nativeEnum(
            VehicleType,
        ),

        location:
            z.string(),

        fuel: z.nativeEnum(
            FuelType,
        ),

        transmission:
            z.nativeEnum(
                TransmissionType,
            ),

        seats: z
            .number()
            .int()
            .min(1),

        pricePerDay:
            z.number().int(),

        imageBanner:
            z.string(),

        mileage:
            z.string().optional(),

        overview:
            z.string(),

        status:
            z.nativeEnum(
                VehicleStatus,
            ),

        isFeatured:
            z.boolean(),

        isActive:
            z.boolean(),
    });

export const DeleteVehicleSchema =
    z.object({
        id: z.uuid(),
    });

export const FindVehicleByIdSchema =
    z.object({
        id: z.uuid(),
    });

export const FindVehicleBySlugSchema =
    z.object({
        slug: z.string(),
    });

export const UpdateVehicleStatusSchema =
    z.object({
        id: z.uuid(),

        status:
            z.nativeEnum(
                VehicleStatus,
            ),
    });

export const UpdateVehicleFeaturedSchema =
    z.object({
        id: z.uuid(),
        isFeatured:
            z.boolean(),
    });

/* =========================================================
 GALLERY
 ========================================================= */

export const CreateVehicleGallerySchema =
    z.object({
        vehicleId:
            z.uuid(),

        imageUrl:
            z.string(),

        sortOrder:
        optionalSortOrderSchema,
    });

export const DeleteVehicleGallerySchema =
    z.object({
        id: z.uuid(),
    });

/* =========================================================
 FAQ
 ========================================================= */

export const CreateVehicleFaqSchema =
    z.object({
        vehicleId:
            z.uuid(),

        question: z
            .string()
            .min(
                3,
                "Pertanyaan terlalu pendek",
            ),

        answer: z
            .string()
            .min(
                3,
                "Jawaban terlalu pendek",
            ),

        sortOrder:
        optionalSortOrderSchema,
    });

export const UpdateVehicleFaqSchema =
    z.object({
        id: z.uuid(),

        vehicleId:
            z.uuid(),

        question:
            z.string(),

        answer:
            z.string(),

        sortOrder:
        optionalSortOrderSchema,
    });

export const DeleteVehicleFaqSchema =
    z.object({
        id: z.uuid(),
    });

/* =========================================================
 TERM
 ========================================================= */

export const CreateVehicleTermSchema =
    z.object({
        vehicleId:z.uuid(),

        content: z
            .string()
            .min(
                3,
                "Konten wajib diisi",
            ),
        sortOrder:optionalSortOrderSchema,
    });

export const UpdateVehicleTermSchema =
    z.object({
        id: z.uuid(),
        vehicleId: z.uuid(),
        content:z.string(),
        sortOrder:optionalSortOrderSchema,
    });

export const DeleteVehicleTermSchema =
    z.object({
        id: z.uuid(),
    });

/* =========================================================
 EXCLUDED
 ========================================================= */

export const CreateVehicleExcludedSchema =
    z.object({
        vehicleId: z.uuid(),
        content:z.string(),
        sortOrder:
        optionalSortOrderSchema,
    });

export const UpdateVehicleExcludedSchema =
    z.object({
        id: z.uuid(),
        vehicleId:z.uuid(),
        content:z.string(),
        sortOrder:
        optionalSortOrderSchema,
    });

export const DeleteVehicleExcludedSchema =
    z.object({
        id: z.uuid(),
    });

/* =========================================================
 UPLOAD
 ========================================================= */

export const UploadVehicleBannerSchema =
    z.object({
        file: fileSchema,
    });

export const UploadVehicleGallerySchema =
    z.object({
        vehicleId:z.uuid(),
        file:fileSchema,
        sortOrder: optionalSortOrderSchema,
    });

/* =========================================================
 TYPES
 ========================================================= */

export type CreateVehicleSchemaType =z.infer< typeof CreateVehicleSchema>;

export type UpdateVehicleSchemaType =z.infer<typeof UpdateVehicleSchema>;

export type UploadVehicleBannerSchemaType =z.infer<typeof UploadVehicleBannerSchema>;

export type UploadVehicleGallerySchemaType =z.infer<typeof UploadVehicleGallerySchema>;