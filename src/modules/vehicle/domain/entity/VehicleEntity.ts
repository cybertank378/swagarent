//Files: src/modules/vehicle/domain/entity/VehicleEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";
import { BaseEntityProps } from "@/core/base/BaseEntityProps";

import {
    VehicleType,
    FuelType,
    TransmissionType,
    VehicleStatus,
} from "@/libs/enums";

export interface VehicleEntityProps extends BaseEntityProps {
    slug: string;
    name: string;
    subtitle: string;

    type: VehicleType;

    location: string;

    fuel: FuelType;

    transmission: TransmissionType;

    seats: number;

    pricePerDay: number;

    imageBanner: string;

    mileage?: string | null;

    overview: string;

    status: VehicleStatus;

    isFeatured?: boolean;

    isActive?: boolean;

    createdBy?: string | null;

    updatedBy?: string | null;

    deletedBy?: string | null;
}

export class VehicleEntity extends BaseEntity {
    private slug: string;

    private name: string;

    private subtitle: string;

    private type: VehicleType;

    private location: string;

    private fuel: FuelType;

    private transmission: TransmissionType;

    private seats: number;

    private pricePerDay: number;

    private imageBanner: string;

    private mileage?: string | null;

    private overview: string;

    private status: VehicleStatus;

    private isFeatured: boolean;

    private isActive: boolean;

    private createdBy?: string | null;

    private updatedBy?: string | null;

    private deletedBy?: string | null;

    constructor(
        props: VehicleEntityProps,
    ) {
        super(props);

        this.slug = props.slug;

        this.name = props.name;

        this.subtitle = props.subtitle;

        this.type = props.type;

        this.location = props.location;

        this.fuel = props.fuel;

        this.transmission = props.transmission;

        this.seats = props.seats;

        this.pricePerDay = props.pricePerDay;

        this.imageBanner = props.imageBanner;

        this.mileage = props.mileage ?? null;

        this.overview = props.overview;

        this.status = props.status;

        this.isFeatured = props.isFeatured ?? false;

        this.isActive = props.isActive ?? true;

        this.createdBy =props.createdBy ?? null;

        this.updatedBy = props.updatedBy ?? null;

        this.deletedBy = props.deletedBy ?? null;
    }

    getSlug(): string {
        return this.slug;
    }

    getName(): string {
        return this.name;
    }

    getSubtitle(): string {
        return this.subtitle;
    }

    getType(): VehicleType {
        return this.type;
    }

    getLocation(): string {
        return this.location;
    }

    getFuel(): FuelType {
        return this.fuel;
    }

    getTransmission(): TransmissionType {
        return this.transmission;
    }

    getSeats(): number {
        return this.seats;
    }

    getPricePerDay(): number {
        return this.pricePerDay;
    }

    getImageBanner(): string {
        return this.imageBanner;
    }

    getMileage():
        | string
        | null
        | undefined {
        return this.mileage;
    }

    getOverview(): string {
        return this.overview;
    }

    getStatus(): VehicleStatus {
        return this.status;
    }

    getIsFeatured(): boolean {
        return this.isFeatured;
    }

    getIsActive(): boolean {
        return this.isActive;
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

    setBanner(
        image: string,
    ): void {
        this.imageBanner = image;

        this.touch();
    }

    setFeatured(
        value: boolean,
    ): void {
        this.isFeatured = value;

        this.touch();
    }

    setActive(
        value: boolean,
    ): void {
        this.isActive = value;

        this.touch();
    }

    setStatus(
        status: VehicleStatus,
    ): void {
        this.status = status;
        this.touch();
    }

    toJSON() {
        return {
            id: this.getId(),
            slug: this.slug,
            name: this.name,
            subtitle:this.subtitle,
            type: this.type,
            location:this.location,
            fuel: this.fuel,
            transmission:this.transmission,
            seats: this.seats,
            pricePerDay:this.pricePerDay,
            imageBanner:this.imageBanner,
            mileage:this.mileage,
            overview:this.overview,
            status: this.status,
            isFeatured: this.isFeatured,
            isActive: this.isActive,
            createdAt: this.getCreatedAt(),
            updatedAt: this.getUpdatedAt(),
            deletedAt: this.getDeletedAt(),
            createdBy: this.createdBy,
            updatedBy: this.updatedBy,
            deletedBy: this.deletedBy,
        };
    }
}
