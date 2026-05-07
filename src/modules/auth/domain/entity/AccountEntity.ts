//Files: src/modules/auth/domain/entity/AccountEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

/* =========================================================
 ACCOUNT ENTITY
 ========================================================= */

export interface AccountEntityProps
    extends BaseEntityProps {
    userId: string;

    providerType: string;

    provider: string;

    providerAccountId: string;

    refreshToken?: string | null;

    accessToken?: string | null;

    accessTokenExpires?: Date | null;
}

export class AccountEntity extends BaseEntity {
    private userId: string;

    private providerType: string;

    private provider: string;

    private providerAccountId: string;

    private refreshToken?: string | null;

    private accessToken?: string | null;

    private accessTokenExpires?: Date | null;

    constructor(
        props: AccountEntityProps,
    ) {
        super(props);

        this.userId =
            props.userId;

        this.providerType =
            props.providerType;

        this.provider =
            props.provider;

        this.providerAccountId =
            props.providerAccountId;

        this.refreshToken =
            props.refreshToken ??
            null;

        this.accessToken =
            props.accessToken ??
            null;

        this.accessTokenExpires =
            props.accessTokenExpires ??
            null;
    }

    /* =====================================================
     GETTERS
    ===================================================== */

    getUserId(): string {
        return this.userId;
    }

    getProviderType(): string {
        return this.providerType;
    }

    getProvider(): string {
        return this.provider;
    }

    getProviderAccountId(): string {
        return this.providerAccountId;
    }

    getRefreshToken():
        | string
        | null
        | undefined {
        return this.refreshToken;
    }

    getAccessToken():
        | string
        | null
        | undefined {
        return this.accessToken;
    }

    getAccessTokenExpires():
        | Date
        | null
        | undefined {
        return this.accessTokenExpires;
    }

    /* =====================================================
     METHODS
    ===================================================== */

    updateAccessToken(
        token?: string | null,
        expires?: Date | null,
    ): void {
        this.accessToken =
            token ?? null;

        this.accessTokenExpires =
            expires ?? null;
    }

    updateRefreshToken(
        token?: string | null,
    ): void {
        this.refreshToken =
            token ?? null;
    }

    clearTokens(): void {
        this.refreshToken = null;

        this.accessToken = null;

        this.accessTokenExpires =
            null;
    }

    /* =====================================================
     JSON
    ===================================================== */

    toJSON() {
        return {
            id: this.getId(),

            userId:
            this.userId,

            providerType:
            this.providerType,

            provider:
            this.provider,

            providerAccountId:
            this.providerAccountId,

            refreshToken:
            this.refreshToken,

            accessToken:
            this.accessToken,

            accessTokenExpires:
            this.accessTokenExpires,

            createdAt:
                this.getCreatedAt(),

            updatedAt:
                this.getUpdatedAt(),

            deletedAt:
                this.getDeletedAt(),
        };
    }
}