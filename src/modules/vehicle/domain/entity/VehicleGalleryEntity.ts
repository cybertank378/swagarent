//Files: src/modules/vehicle/domain/entity/VehicleGalleryEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";
import { BaseEntityProps } from "@/core/base/BaseEntityProps";

export interface VehicleGalleryEntityProps extends BaseEntityProps {
    vehicleId: string;
    imageUrl: string;
    sortOrder?: number;
    createdBy?: string | null;
    updatedBy?: string | null;
    deletedBy?: string | null;
}

export class VehicleGalleryEntity extends BaseEntity {
    private vehicleId: string;
    private imageUrl: string;
    private sortOrder: number;
    private createdBy?: string | null;
    private updatedBy?: string | null;
    private deletedBy?: string | null;

    constructor(
        props: VehicleGalleryEntityProps,
    ) {
        super(props);

        this.vehicleId =
            props.vehicleId;

        this.imageUrl =
            props.imageUrl;

        this.sortOrder =
            props.sortOrder ?? 0;

        this.createdBy =
            props.createdBy ?? null;

        this.updatedBy =
            props.updatedBy ?? null;

        this.deletedBy =
            props.deletedBy ?? null;
    }

    getVehicleId(): string {
        return this.vehicleId;
    }

    getImageUrl(): string {
        return this.imageUrl;
    }

    getSortOrder(): number {
        return this.sortOrder;
    }

    toJSON() {
        return {
            id: this.getId(),

            vehicleId:
            this.vehicleId,

            imageUrl:
            this.imageUrl,

            sortOrder:
            this.sortOrder,

            createdAt:
                this.getCreatedAt(),

            updatedAt:
                this.getUpdatedAt(),

            deletedAt:
                this.getDeletedAt(),
        };
    }
}
