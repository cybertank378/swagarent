//Files: src/modules/auth/domain/mapper/AccountMapper.ts

import {
    AccountEntity,
} from "@/modules/auth/domain/entity/AccountEntity";

import {
    AccountPayload,
} from "@/modules/auth/domain/builder/AuthQueryBuilder";

export class AccountMapper {
    /* =====================================================
     TO ENTITY
    ===================================================== */

    static toEntity(
        payload: AccountPayload,
    ): AccountEntity {
        return new AccountEntity({
            id:
            payload.id,

            userId:
            payload.userId,

            providerType:
            payload.providerType,

            provider:
            payload.provider,

            providerAccountId:
            payload.providerAccountId,

            refreshToken:
            payload.refreshToken,

            accessToken:
            payload.accessToken,

            accessTokenExpires:
            payload.accessTokenExpires,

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
        entity: AccountEntity,
    ) {
        return {
            userId:
                entity.getUserId(),

            providerType:
                entity.getProviderType(),

            provider:
                entity.getProvider(),

            providerAccountId:
                entity.getProviderAccountId(),

            refreshToken:
                entity.getRefreshToken(),

            accessToken:
                entity.getAccessToken(),

            accessTokenExpires:
                entity.getAccessTokenExpires(),
        };
    }
}