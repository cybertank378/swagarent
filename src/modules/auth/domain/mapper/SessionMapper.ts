//Files: src/modules/auth/domain/mapper/SessionMapper.ts

import type { SessionPayload } from "@/modules/auth/domain/builder/AuthQueryBuilder";
import { SessionEntity } from "@/modules/auth/domain/entity/SessionEntity";

export class SessionMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(payload: SessionPayload): SessionEntity {
        return new SessionEntity({
            id: payload.id,

            userId: payload.userId,

            expires: payload.expires,

            sessionToken: payload.sessionToken,

            accessToken: payload.accessToken,

            createdAt: payload.createdAt,

            updatedAt: payload.updatedAt,

            deletedAt: payload.deletedAt,
        });
    }

    /* =====================================================
     TO OBJECT
    ===================================================== */

    static toObject(entity: SessionEntity) {
        return {
            userId: entity.getUserId(),

            expires: entity.getExpires(),

            sessionToken: entity.getSessionToken(),

            accessToken: entity.getAccessToken(),
        };
    }
}
