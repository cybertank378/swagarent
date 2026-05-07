//Files: src/modules/vehicle/domain/mapper/VehicleFaqMapper.ts

import {
    VehicleFaqEntity,
} from "@/modules/vehicle/domain/entity/VehicleFaqEntity";

import {
    VehicleFaqPayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

export class VehicleFaqMapper {
    static toEntity(
        payload: VehicleFaqPayload,
    ): VehicleFaqEntity {
        return new VehicleFaqEntity({
            id:
            payload.id,

            vehicleId:
            payload.vehicleId,

            question:
            payload.question,

            answer:
            payload.answer,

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
        entity: VehicleFaqEntity,
    ) {
        return {
            vehicleId:
                entity.getVehicleId(),

            question:
                entity.getQuestion(),

            answer:
                entity.getAnswer(),

            sortOrder:
                entity.getSortOrder(),
        };
    }
}