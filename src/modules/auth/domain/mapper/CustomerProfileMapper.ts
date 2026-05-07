// src/modules/auth/domain/mapper/CustomerProfileMapper.ts

import {
    CustomerProfileEntity,
} from "@/modules/auth/domain/entity/CustomerProfileEntity";

import {
    CustomerProfilePayload,
} from "@/modules/auth/domain/builder/AuthQueryBuilder";

export class CustomerProfileMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(
        payload: CustomerProfilePayload,
    ): CustomerProfileEntity {
        return new CustomerProfileEntity({
            id:
            payload.id,

            userId:
            payload.userId,

            identityType:
            payload.identityType,

            identityNumber:
            payload.identityNumber,

            photoUrl:
            payload.photoUrl,

            phoneNumber:
            payload.phoneNumber,

            emergencyContact:
            payload.emergencyContact,

            guarantor:
            payload.guarantor,

            rentalAgreementNumber:
            payload.rentalAgreementNumber,

            createdAt:
            payload.createdAt,

            updatedAt:
            payload.updatedAt,

            deletedAt:
            payload.deletedAt,
        });
    }

    /* =====================================================
     TO OBJECT
    ===================================================== */

    static toObject(
        entity: CustomerProfileEntity,
    ) {
        return {
            userId:
                entity.getUserId(),

            identityType:
                entity.getIdentityType(),

            identityNumber:
                entity.getIdentityNumber(),

            photoUrl:
                entity.getPhotoUrl(),

            phoneNumber:
                entity.getPhoneNumber(),

            emergencyContact:
                entity.getEmergencyContact(),

            guarantor:
                entity.getGuarantor(),

            rentalAgreementNumber:
                entity.getRentalAgreementNumber(),
        };
    }
}