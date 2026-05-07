//Files:  src/modules/vehicle/domain/mapper/VehicleExcludedMapper.ts

import {
    VehicleExcludedEntity,
} from "@/modules/vehicle/domain/entity/VehicleExcludedEntity";

import {
    VehicleExcludedPayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

export class VehicleExcludedMapper {
    static toEntity(
        payload: VehicleExcludedPayload,
    ): VehicleExcludedEntity {
        return new VehicleExcludedEntity({
            id:
            payload.id,

            vehicleId:
            payload.vehicleId,

            content:
            payload.content,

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
        entity: VehicleExcludedEntity,
    ) {
        return {
            vehicleId:
                entity.getVehicleId(),

            content:
                entity.getContent(),

            sortOrder:
                entity.getSortOrder(),
        };
    }
}