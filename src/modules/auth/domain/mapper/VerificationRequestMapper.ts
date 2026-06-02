// src/modules/auth/domain/mapper/VerificationRequestMapper.ts

import type { VerificationRequestPayload } from "@/modules/auth/domain/builder/AuthQueryBuilder";
import { VerificationRequestEntity } from "@/modules/auth/domain/entity/VerificationRequestEntity";

export class VerificationRequestMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(payload: VerificationRequestPayload): VerificationRequestEntity {
        return new VerificationRequestEntity({
            id: payload.id,

            identifier: payload.identifier,

            token: payload.token,

            expires: payload.expires,

            createdAt: payload.createdAt,

            updatedAt: payload.updatedAt,

            deletedAt: payload.deletedAt,
        });
    }

    /* =====================================================
     TO OBJECT
    ===================================================== */

    static toObject(entity: VerificationRequestEntity) {
        return {
            identifier: entity.getIdentifier(),

            token: entity.getToken(),

            expires: entity.getExpires(),
        };
    }
}
