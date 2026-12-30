//Files: src/modules/auth/domain/mapper/UserMapper.ts
// src/modules/auth/domain/mapper/UserMapper.ts

import { Role } from "@/libs/enums";
import type { UserAuthPayload } from "@/modules/auth/domain/builder/AuthQueryBuilder";
import { UserEntity } from "@/modules/auth/domain/entity/UserEntity";

function normalizeRole(role: UserAuthPayload["role"]): Role {
    return role?.code === Role.ADMIN ? Role.ADMIN : Role.CUSTOMER;
}

export class UserMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(payload: UserAuthPayload): UserEntity {
        return new UserEntity({
            id: payload.id,

            name: payload.name,

            email: payload.email,

            password: payload.password,

            image: payload.image,

            role: normalizeRole(payload.role),

            emailVerified: payload.emailVerified,

            resetToken: payload.resetToken,

            resetTokenExpires: payload.resetTokenExpires,

            verifyToken: payload.verifyToken,

            verifyTokenExpires: payload.verifyTokenExpires,

            createdAt: payload.createdAt,

            updatedAt: payload.updatedAt,

            deletedAt: payload.deletedAt,
        });
    }

    /* =====================================================
     TO OBJECT
    ===================================================== */

    static toObject(entity: UserEntity) {
        return {
            name: entity.getName(),

            email: entity.getEmail(),

            password: entity.getPassword(),

            image: entity.getImage(),

            emailVerified: entity.getEmailVerified(),

            resetToken: entity.getResetToken(),

            resetTokenExpires: entity.getResetTokenExpires(),

            verifyToken: entity.getVerifyToken(),

            verifyTokenExpires: entity.getVerifyTokenExpires(),
        };
    }
}
