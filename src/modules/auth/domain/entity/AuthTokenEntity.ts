//Files: src/modules/auth/domain/entity/AuthTokenEntity.ts

export interface AuthTokenEntityProps {
    accessToken: string;
    refreshToken?: string;
    expiresIn?: number;
}

export class AuthTokenEntity {
    private accessToken: string;

    private refreshToken?: string;

    private expiresIn?: number;

    constructor(
        props: AuthTokenEntityProps
    ) {
        this.accessToken =
            props.accessToken;

        this.refreshToken =
            props.refreshToken;

        this.expiresIn =
            props.expiresIn;
    }

    getAccessToken(): string {
        return this.accessToken;
    }

    getRefreshToken():
        | string
        | undefined {
        return this.refreshToken;
    }

    getExpiresIn():
        | number
        | undefined {
        return this.expiresIn;
    }
}
