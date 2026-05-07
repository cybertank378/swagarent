//Files: src/modules/vehicle/domain/entity/VehicleExcludedEntity.ts


import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

export interface VehicleExcludedEntityProps
    extends BaseEntityProps {
    vehicleId: string;

    content: string;

    sortOrder?: number;

    createdBy?: string | null;

    updatedBy?: string | null;

    deletedBy?: string | null;
}

export class VehicleExcludedEntity extends BaseEntity {
    private vehicleId: string;

    private content: string;

    private sortOrder: number;

    private createdBy?: string | null;

    private updatedBy?: string | null;

    private deletedBy?: string | null;

    constructor(
        props: VehicleExcludedEntityProps,
    ) {
        super(props);

        this.vehicleId =
            props.vehicleId;

        this.content =
            props.content;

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

    getContent(): string {
        return this.content;
    }

    getSortOrder(): number {
        return this.sortOrder;
    }

    getCreatedBy():
        | string
        | null
        | undefined {
        return this.createdBy;
    }

    getUpdatedBy():
        | string
        | null
        | undefined {
        return this.updatedBy;
    }

    getDeletedBy():
        | string
        | null
        | undefined {
        return this.deletedBy;
    }

    updateContent(
        content: string,
    ): void {
        this.content = content;

        this.touch();
    }

    updateSortOrder(
        sortOrder: number,
    ): void {
        this.sortOrder =
            sortOrder;

        this.touch();
    }

    toJSON() {
        return {
            id: this.getId(),

            vehicleId:
            this.vehicleId,

            content:
            this.content,

            sortOrder:
            this.sortOrder,

            createdAt:
                this.getCreatedAt(),

            updatedAt:
                this.getUpdatedAt(),

            deletedAt:
                this.getDeletedAt(),

            createdBy:
            this.createdBy,

            updatedBy:
            this.updatedBy,

            deletedBy:
            this.deletedBy,
        };
    }
}
