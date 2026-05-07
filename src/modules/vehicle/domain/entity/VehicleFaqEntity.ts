//Files: src/modules/vehicle/domain/entity/VehicleFaqEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

export interface VehicleFaqEntityProps
    extends BaseEntityProps {
    vehicleId: string;

    question: string;

    answer: string;

    sortOrder?: number;

    createdBy?: string | null;

    updatedBy?: string | null;

    deletedBy?: string | null;
}

export class VehicleFaqEntity extends BaseEntity {
    private vehicleId: string;

    private question: string;

    private answer: string;

    private sortOrder: number;

    private createdBy?: string | null;

    private updatedBy?: string | null;

    private deletedBy?: string | null;

    constructor(
        props: VehicleFaqEntityProps,
    ) {
        super(props);

        this.vehicleId =
            props.vehicleId;

        this.question =
            props.question;

        this.answer =
            props.answer;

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

    getQuestion(): string {
        return this.question;
    }

    getAnswer(): string {
        return this.answer;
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

    updateQuestion(
        question: string,
    ): void {
        this.question = question;

        this.touch();
    }

    updateAnswer(
        answer: string,
    ): void {
        this.answer = answer;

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

            vehicleId:this.vehicleId,
            question:this.question,
            answer: this.answer,
            sortOrder:this.sortOrder,
            createdAt:this.getCreatedAt(),
            updatedAt:this.getUpdatedAt(),
            deletedAt:this.getDeletedAt(),
            createdBy:this.createdBy,
            updatedBy:this.updatedBy,
            deletedBy:this.deletedBy,
        };
    }
}
