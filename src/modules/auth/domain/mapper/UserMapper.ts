//Files: src/modules/auth/domain/mapper/UserMapper.ts
// src/modules/auth/domain/mapper/UserMapper.ts

import {
    UserEntity,
} from "@/modules/auth/domain/entity/UserEntity";

import {
    UserAuthPayload,
} from "@/modules/auth/domain/builder/AuthQueryBuilder";

export class UserMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(
        payload: UserAuthPayload,
    ): UserEntity {
        return new UserEntity({
            id:
            payload.id,

            name:
            payload.name,

            email:
            payload.email,

            password:
            payload.password,

            image:
            payload.image,

            role:
            payload.role,

            emailVerified:
            payload.emailVerified,

            resetToken:
            payload.resetToken,

            resetTokenExpires:
            payload.resetTokenExpires,

            verifyToken:
            payload.verifyToken,

            verifyTokenExpires:
            payload.verifyTokenExpires,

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
        entity: UserEntity,
    ) {
        return {
            name:
                entity.getName(),

            email:
                entity.getEmail(),

            password:
                entity.getPassword(),

            image:
                entity.getImage(),

            role:
                entity.getRole(),

            emailVerified:
                entity.getEmailVerified(),

            resetToken:
                entity.getResetToken(),

            resetTokenExpires:
                entity.getResetTokenExpires(),

            verifyToken:
                entity.getVerifyToken(),

            verifyTokenExpires:
                entity.getVerifyTokenExpires(),
        };
    }
}