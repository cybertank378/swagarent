//Files: src/modules/auth/domain/mapper/SessionMapper.ts

import {
    SessionEntity,
} from "@/modules/auth/domain/entity/SessionEntity";

import {
    SessionPayload,
} from "@/modules/auth/domain/builder/AuthQueryBuilder";

export class SessionMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(
        payload: SessionPayload,
    ): SessionEntity {
        return new SessionEntity({
            id:
            payload.id,

            userId:
            payload.userId,

            expires:
            payload.expires,

            sessionToken:
            payload.sessionToken,

            accessToken:
            payload.accessToken,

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
        entity: SessionEntity,
    ) {
        return {
            userId:
                entity.getUserId(),

            expires:
                entity.getExpires(),

            sessionToken:
                entity.getSessionToken(),

            accessToken:
                entity.getAccessToken(),
        };
    }
}