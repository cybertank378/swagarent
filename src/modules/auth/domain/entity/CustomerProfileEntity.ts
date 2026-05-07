//Files: src/modules/auth/domain/entity/CustomerProfileEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

/* =========================================================
 CUSTOMER PROFILE ENTITY
 ========================================================= */

export interface CustomerProfileEntityProps
    extends BaseEntityProps {
    userId: string;

    identityType?: string | null;

    identityNumber?: string | null;

    photoUrl?: string | null;

    phoneNumber?: string | null;

    emergencyContact?: string | null;

    guarantor?: string | null;

    rentalAgreementNumber?: string | null;
}

export class CustomerProfileEntity extends BaseEntity {
    private userId: string;

    private identityType?: string | null;

    private identityNumber?: string | null;

    private photoUrl?: string | null;

    private phoneNumber?: string | null;

    private emergencyContact?: string | null;

    private guarantor?: string | null;

    private rentalAgreementNumber?: string | null;

    constructor(
        props: CustomerProfileEntityProps,
    ) {
        super(props);

        this.userId =
            props.userId;

        this.identityType =
            props.identityType ??
            null;

        this.identityNumber =
            props.identityNumber ??
            null;

        this.photoUrl =
            props.photoUrl ??
            null;

        this.phoneNumber =
            props.phoneNumber ??
            null;

        this.emergencyContact =
            props.emergencyContact ??
            null;

        this.guarantor =
            props.guarantor ??
            null;

        this.rentalAgreementNumber =
            props.rentalAgreementNumber ??
            null;
    }

    /* =====================================================
     GETTERS
    ===================================================== */

    getUserId(): string {
        return this.userId;
    }

    getIdentityType():
        | string
        | null
        | undefined {
        return this.identityType;
    }

    getIdentityNumber():
        | string
        | null
        | undefined {
        return this.identityNumber;
    }

    getPhotoUrl():
        | string
        | null
        | undefined {
        return this.photoUrl;
    }

    getPhoneNumber():
        | string
        | null
        | undefined {
        return this.phoneNumber;
    }

    getEmergencyContact():
        | string
        | null
        | undefined {
        return this.emergencyContact;
    }

    getGuarantor():
        | string
        | null
        | undefined {
        return this.guarantor;
    }

    getRentalAgreementNumber():
        | string
        | null
        | undefined {
        return this.rentalAgreementNumber;
    }

    /* =====================================================
     METHODS
    ===================================================== */

    updateIdentity(
        type?: string | null,
        number?: string | null,
    ): void {
        this.identityType =
            type ?? null;

        this.identityNumber =
            number ?? null;
    }

    updateContact(
        phone?: string | null,
        emergency?: string | null,
    ): void {
        this.phoneNumber =
            phone ?? null;

        this.emergencyContact =
            emergency ?? null;
    }

    updatePhoto(
        photoUrl?: string | null,
    ): void {
        this.photoUrl =
            photoUrl ?? null;
    }

    updateGuarantor(
        guarantor?: string | null,
    ): void {
        this.guarantor =
            guarantor ?? null;
    }

    updateRentalAgreement(
        number?: string | null,
    ): void {
        this.rentalAgreementNumber =
            number ?? null;
    }

    /* =====================================================
     JSON
    ===================================================== */

    toJSON() {
        return {
            id: this.getId(),

            userId:
            this.userId,

            identityType:
            this.identityType,

            identityNumber:
            this.identityNumber,

            photoUrl:
            this.photoUrl,

            phoneNumber:
            this.phoneNumber,

            emergencyContact:
            this.emergencyContact,

            guarantor:
            this.guarantor,

            rentalAgreementNumber:
            this.rentalAgreementNumber,

            createdAt:
                this.getCreatedAt(),

            updatedAt:
                this.getUpdatedAt(),

            deletedAt:
                this.getDeletedAt(),
        };
    }
}