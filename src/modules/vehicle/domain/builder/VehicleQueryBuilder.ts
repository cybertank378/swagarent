//Files: src/modules/vehicle/domain/builder/VehicleQueryBuilder.ts

import { Prisma } from "@/generated/prisma";

/* =========================================================
 VEHICLE
 ========================================================= */

export class VehicleQueryBuilder {
    /* =====================================================
     VEHICLE
    ===================================================== */

    static vehicleSelect() {
        return {
            id: true,

            slug: true,

            name: true,

            subtitle: true,

            type: true,

            location: true,

            fuel: true,

            transmission: true,

            seats: true,

            pricePerDay: true,

            imageBanner: true,

            mileage: true,

            overview: true,

            status: true,

            isFeatured: true,

            isActive: true,

            createdAt: true,

            createdBy: true,

            updatedAt: true,

            updatedBy: true,

            deletedAt: true,

            deletedBy: true,
        } satisfies Prisma.VehicleSelect;
    }

    /* =====================================================
     VEHICLE GALLERY
    ===================================================== */

    static gallerySelect() {
        return {
            id: true,

            vehicleId: true,

            imageUrl: true,

            sortOrder: true,

            createdAt: true,

            createdBy: true,

            updatedAt: true,

            updatedBy: true,

            deletedAt: true,

            deletedBy: true,
        } satisfies Prisma.VehicleGallerySelect;
    }

    /* =====================================================
     VEHICLE FAQ
    ===================================================== */

    static faqSelect() {
        return {
            id: true,

            vehicleId: true,

            question: true,

            answer: true,

            sortOrder: true,

            createdAt: true,

            createdBy: true,

            updatedAt: true,

            updatedBy: true,

            deletedAt: true,

            deletedBy: true,
        } satisfies Prisma.VehicleFaqSelect;
    }

    /* =====================================================
     VEHICLE TERM
    ===================================================== */

    static termSelect() {
        return {
            id: true,

            vehicleId: true,

            content: true,

            sortOrder: true,

            createdAt: true,

            createdBy: true,

            updatedAt: true,

            updatedBy: true,

            deletedAt: true,

            deletedBy: true,
        } satisfies Prisma.VehicleTermSelect;
    }

    /* =====================================================
     VEHICLE EXCLUDED
    ===================================================== */

    static excludedSelect() {
        return {
            id: true,

            vehicleId: true,

            content: true,

            sortOrder: true,

            createdAt: true,

            createdBy: true,

            updatedAt: true,

            updatedBy: true,

            deletedAt: true,

            deletedBy: true,
        } satisfies Prisma.VehicleExcludedSelect;
    }

    /* =====================================================
     VEHICLE DETAIL
    ===================================================== */

    static vehicleDetailSelect() {
        return {
            ...this.vehicleSelect(),

            galleries: {
                select:
                    this.gallerySelect(),

                orderBy: {
                    sortOrder:
                        "asc",
                },
            },

            faqs: {
                select:
                    this.faqSelect(),

                orderBy: {
                    sortOrder:
                        "asc",
                },
            },

            terms: {
                select:
                    this.termSelect(),

                orderBy: {
                    sortOrder:
                        "asc",
                },
            },

            excluded: {
                select:
                    this.excludedSelect(),

                orderBy: {
                    sortOrder:
                        "asc",
                },
            },
        } satisfies Prisma.VehicleSelect;
    }
}

/* =========================================================
 PAYLOAD TYPES
 ========================================================= */

export type VehiclePayload =
    Prisma.VehicleGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.vehicleSelect
        >;
    }>;

export type VehicleGalleryPayload =
    Prisma.VehicleGalleryGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.gallerySelect
        >;
    }>;

export type VehicleFaqPayload =
    Prisma.VehicleFaqGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.faqSelect
        >;
    }>;

export type VehicleTermPayload =
    Prisma.VehicleTermGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.termSelect
        >;
    }>;

export type VehicleExcludedPayload =
    Prisma.VehicleExcludedGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.excludedSelect
        >;
    }>;

export type VehicleDetailPayload =
    Prisma.VehicleGetPayload<{
        select: ReturnType<
            typeof VehicleQueryBuilder.vehicleDetailSelect
        >;
    }>;
