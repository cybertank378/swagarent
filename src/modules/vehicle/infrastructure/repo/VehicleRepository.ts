//Files: src/modules/vehicle/infrastructure/repo/VehicleRepository.ts


// src/modules/vehicle/infrastructure/repositories/VehicleRepository.ts

import { prisma } from "@/libs/prisma";

import { VehicleRepositoryInterface } from "@/modules/vehicle/domain/interfaces/VehicleRepositoryInterface";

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

import {
    VehicleEntity,
} from "@/modules/vehicle/domain/entity/VehicleEntity";

import {
    VehicleGalleryEntity,
} from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";

import {
    VehicleFaqEntity,
} from "@/modules/vehicle/domain/entity/VehicleFaqEntity";

import {
    VehicleTermEntity,
} from "@/modules/vehicle/domain/entity/VehicleTermEntity";

import {
    VehicleExcludedEntity,
} from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";

import {
    VehicleExcludedPayload,
    VehicleFaqPayload,
    VehicleGalleryPayload,
    VehiclePayload,
    VehicleQueryBuilder,
    VehicleTermPayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

import {
    VehicleExcludedMapper,
    VehicleFaqMapper,
    VehicleGalleryMapper,
    VehicleMapper,
    VehicleTermMapper,
} from "@/modules/vehicle/domain/mapper";

export class VehicleRepository
    implements VehicleRepositoryInterface
{
    /* =====================================================
     VEHICLE
    ===================================================== */

    async findAll(): Promise<
        ReadonlyArray<VehicleEntity>
    > {
        const result:
            VehiclePayload[] =
            await prisma.vehicle.findMany(
                {
                    select:
                        VehicleQueryBuilder.vehicleSelect(),

                    where: {
                        deletedAt:
                            null,
                    },

                    orderBy: {
                        createdAt:
                            "desc",
                    },
                },
            );

        return result.map(
            (
                item: VehiclePayload,
            ) =>
                VehicleMapper.toEntity(
                    item,
                ),
        );
    }

    async findById(
        dto: RepositoryFindVehicleByIdRequestDTO,
    ): Promise<VehicleEntity | null> {
        const result:
            VehiclePayload | null =
            await prisma.vehicle.findUnique(
                {
                    where: {
                        id: dto.id,
                    },

                    select:
                        VehicleQueryBuilder.vehicleSelect(),
                },
            );

        return result
            ? VehicleMapper.toEntity(
                result,
            )
            : null;
    }

    async findBySlug(
        dto: RepositoryFindVehicleBySlugRequestDTO,
    ): Promise<VehicleEntity | null> {
        const result:
            VehiclePayload | null =
            await prisma.vehicle.findUnique(
                {
                    where: {
                        slug:
                        dto.slug,
                    },

                    select:
                        VehicleQueryBuilder.vehicleSelect(),
                },
            );

        return result
            ? VehicleMapper.toEntity(
                result,
            )
            : null;
    }

    async createVehicle(
        dto: RepositoryCreateVehicleRequestDTO,
    ): Promise<VehicleEntity> {
        const result:
            VehiclePayload = await prisma.vehicle.create(
                {
                    data:
                        VehicleMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.vehicleSelect(),
                },
            );

        return VehicleMapper.toEntity(
            result,
        );
    }

    async updateVehicle(
        dto: RepositoryUpdateVehicleRequestDTO,
    ): Promise<VehicleEntity> {
        const id =
            dto.entity.getId();

        const result:
            VehiclePayload =
            await prisma.vehicle.update(
                {
                    where: {
                        id,
                    },

                    data:
                        VehicleMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.vehicleSelect(),
                },
            );

        return VehicleMapper.toEntity(
            result,
        );
    }

    async deleteVehicle(
        dto: RepositoryDeleteVehicleRequestDTO,
    ): Promise<void> {
        await prisma.vehicle.delete(
            {
                where: {
                    id: dto.id,
                },
            },
        );
    }

    /* =====================================================
     GALLERY
    ===================================================== */

    async createGallery(
        dto: RepositoryCreateVehicleGalleryRequestDTO,
    ): Promise<VehicleGalleryEntity> {
        const result:
            VehicleGalleryPayload =
            await prisma.vehicleGallery.create(
                {
                    data:
                        VehicleGalleryMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.gallerySelect(),
                },
            );

        return VehicleGalleryMapper.toEntity(
            result,
        );
    }

    async deleteGallery(
        dto: RepositoryDeleteVehicleGalleryRequestDTO,
    ): Promise<void> {
        await prisma.vehicleGallery.delete(
            {
                where: {
                    id: dto.id,
                },
            },
        );
    }

    async findGalleryByVehicleId(
        dto: RepositoryFindVehicleGalleryRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleGalleryEntity>
    > {
        const result:
            VehicleGalleryPayload[] =
            await prisma.vehicleGallery.findMany(
                {
                    where: {
                        vehicleId:
                        dto.vehicleId,
                    },

                    orderBy: {
                        sortOrder:
                            "asc",
                    },

                    select:
                        VehicleQueryBuilder.gallerySelect(),
                },
            );

        return result.map(
            (
                item: VehicleGalleryPayload,
            ) =>
                VehicleGalleryMapper.toEntity(
                    item,
                ),
        );
    }

    /* =====================================================
     FAQ
    ===================================================== */

    async createFaq(
        dto: RepositoryCreateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqEntity> {
        const result:
            VehicleFaqPayload =
            await prisma.vehicleFaq.create(
                {
                    data:
                        VehicleFaqMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.faqSelect(),
                },
            );

        return VehicleFaqMapper.toEntity(
            result,
        );
    }

    async updateFaq(
        dto: RepositoryUpdateVehicleFaqRequestDTO,
    ): Promise<VehicleFaqEntity> {
        const result:
            VehicleFaqPayload =
            await prisma.vehicleFaq.update(
                {
                    where: {
                        id:
                            dto.entity.getId(),
                    },

                    data:
                        VehicleFaqMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.faqSelect(),
                },
            );

        return VehicleFaqMapper.toEntity(
            result,
        );
    }

    async deleteFaq(
        dto: RepositoryDeleteVehicleFaqRequestDTO,
    ): Promise<void> {
        await prisma.vehicleFaq.delete(
            {
                where: {
                    id: dto.id,
                },
            },
        );
    }

    async findFaqByVehicleId(
        dto: RepositoryFindVehicleFaqRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleFaqEntity>
    > {
        const result:
            VehicleFaqPayload[] =
            await prisma.vehicleFaq.findMany(
                {
                    where: {
                        vehicleId:
                        dto.vehicleId,
                    },

                    orderBy: {
                        sortOrder:
                            "asc",
                    },

                    select:
                        VehicleQueryBuilder.faqSelect(),
                },
            );

        return result.map(
            (
                item: VehicleFaqPayload,
            ) =>
                VehicleFaqMapper.toEntity(
                    item,
                ),
        );
    }

    /* =====================================================
     TERM
    ===================================================== */

    async createTerm(
        dto: RepositoryCreateVehicleTermRequestDTO,
    ): Promise<VehicleTermEntity> {
        const result:
            VehicleTermPayload =
            await prisma.vehicleTerm.create(
                {
                    data:
                        VehicleTermMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.termSelect(),
                },
            );

        return VehicleTermMapper.toEntity(
            result,
        );
    }

    async updateTerm(
        dto: RepositoryUpdateVehicleTermRequestDTO,
    ): Promise<VehicleTermEntity> {
        const result:
            VehicleTermPayload =
            await prisma.vehicleTerm.update(
                {
                    where: {
                        id:
                            dto.entity.getId(),
                    },

                    data:
                        VehicleTermMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.termSelect(),
                },
            );

        return VehicleTermMapper.toEntity(
            result,
        );
    }

    async deleteTerm(
        dto: RepositoryDeleteVehicleTermRequestDTO,
    ): Promise<void> {
        await prisma.vehicleTerm.delete(
            {
                where: {
                    id: dto.id,
                },
            },
        );
    }

    async findTermByVehicleId(
        dto: RepositoryFindVehicleTermRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleTermEntity>
    > {
        const result:
            VehicleTermPayload[] =
            await prisma.vehicleTerm.findMany(
                {
                    where: {
                        vehicleId:
                        dto.vehicleId,
                    },

                    orderBy: {
                        sortOrder:
                            "asc",
                    },

                    select:
                        VehicleQueryBuilder.termSelect(),
                },
            );

        return result.map(
            (
                item: VehicleTermPayload,
            ) =>
                VehicleTermMapper.toEntity(
                    item,
                ),
        );
    }

    /* =====================================================
     EXCLUDED
    ===================================================== */

    async createExcluded(
        dto: RepositoryCreateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedEntity> {
        const result:
            VehicleExcludedPayload =
            await prisma.vehicleExcluded.create(
                {
                    data:
                        VehicleExcludedMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.excludedSelect(),
                },
            );

        return VehicleExcludedMapper.toEntity(
            result,
        );
    }

    async updateExcluded(
        dto: RepositoryUpdateVehicleExcludedRequestDTO,
    ): Promise<VehicleExcludedEntity> {
        const result:
            VehicleExcludedPayload =
            await prisma.vehicleExcluded.update(
                {
                    where: {
                        id:
                            dto.entity.getId(),
                    },

                    data:
                        VehicleExcludedMapper.toObject(
                            dto.entity,
                        ),

                    select:
                        VehicleQueryBuilder.excludedSelect(),
                },
            );

        return VehicleExcludedMapper.toEntity(
            result,
        );
    }

    async deleteExcluded(
        dto: RepositoryDeleteVehicleExcludedRequestDTO,
    ): Promise<void> {
        await prisma.vehicleExcluded.delete(
            {
                where: {
                    id: dto.id,
                },
            },
        );
    }

    async findExcludedByVehicleId(
        dto: RepositoryFindVehicleExcludedRequestDTO,
    ): Promise<
        ReadonlyArray<VehicleExcludedEntity>
    > {
        const result:
            VehicleExcludedPayload[] =
            await prisma.vehicleExcluded.findMany(
                {
                    where: {
                        vehicleId:
                        dto.vehicleId,
                    },

                    orderBy: {
                        sortOrder:
                            "asc",
                    },

                    select:
                        VehicleQueryBuilder.excludedSelect(),
                },
            );

        return result.map(
            (
                item: VehicleExcludedPayload,
            ) =>
                VehicleExcludedMapper.toEntity(
                    item,
                ),
        );
    }
}
