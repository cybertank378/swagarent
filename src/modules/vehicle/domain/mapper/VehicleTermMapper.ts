//Files: src/modules/vehicle/domain/mapper/VehicleTermMapper.ts

import {
    VehicleTermEntity,
} from "@/modules/vehicle/domain/entity/VehicleTermEntity";

import {
    VehicleTermPayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

export class VehicleTermMapper {
    static toEntity(
        payload: VehicleTermPayload,
    ): VehicleTermEntity {
        return new VehicleTermEntity({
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
        entity: VehicleTermEntity,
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