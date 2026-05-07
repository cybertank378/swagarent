// Files : src/modules/vehicle/domain/mapper/VehicleGalleryMapper.ts

import {
    VehicleGalleryEntity,
} from "@/modules/vehicle/domain/entity/VehicleGalleryEntity";

import {
    VehicleGalleryPayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

export class VehicleGalleryMapper {
    static toEntity(
        payload: VehicleGalleryPayload,
    ): VehicleGalleryEntity {
        return new VehicleGalleryEntity({
            id:
            payload.id,

            vehicleId:
            payload.vehicleId,

            imageUrl:
            payload.imageUrl,

            sortOrder:
            payload.sortOrder,

            createdAt:
            payload.createdAt,

            updatedAt:
            payload.updatedAt,

            deletedAt:
            payload.deletedAt,
        });
    }

    static toObject(
        entity: VehicleGalleryEntity,
    ) {
        return {
            vehicleId:
                entity.getVehicleId(),

            imageUrl:
                entity.getImageUrl(),

            sortOrder:
                entity.getSortOrder(),
        };
    }
}