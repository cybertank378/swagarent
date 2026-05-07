//Files: src/modules/vehicle/domain/mapper/VehicleMapper.ts


// src/modules/vehicle/domain/mapper/VehicleMapper.ts

import { VehicleEntity } from "@/modules/vehicle/domain/entity/VehicleEntity";

import {
    VehiclePayload,
} from "@/modules/vehicle/domain/builder/VehicleQueryBuilder";

export class VehicleMapper {
    static toEntity(
        payload: VehiclePayload,
    ): VehicleEntity {
        return new VehicleEntity({
            id:payload.id,

            slug:payload.slug,

            name:payload.name,

            subtitle:
            payload.subtitle,

            type:
            payload.type,

            location:
            payload.location,

            fuel:
            payload.fuel,

            transmission:
            payload.transmission,

            seats:
            payload.seats,

            pricePerDay:
            payload.pricePerDay,

            imageBanner:
            payload.imageBanner,

            mileage:
            payload.mileage,

            overview:
            payload.overview,

            status:
            payload.status,

            isFeatured:
            payload.isFeatured,

            isActive:
            payload.isActive,

            createdAt:
            payload.createdAt,

            updatedAt:
            payload.updatedAt,

            deletedAt:
            payload.deletedAt,
        });
    }


    static toObject(
        entity: VehicleEntity,
    ) {
        return {
            slug:
                entity.getSlug(),

            name:
                entity.getName(),

            subtitle:
                entity.getSubtitle(),

            type:
                entity.getType(),

            location:
                entity.getLocation(),

            fuel:
                entity.getFuel(),

            transmission:
                entity.getTransmission(),

            seats:
                entity.getSeats(),

            pricePerDay:
                entity.getPricePerDay(),

            imageBanner:
                entity.getImageBanner(),

            mileage:
                entity.getMileage(),

            overview:
                entity.getOverview(),

            status:
                entity.getStatus(),

            isFeatured:
                entity.getIsFeatured(),

            isActive:
                entity.getIsActive(),
        };
    }
}


