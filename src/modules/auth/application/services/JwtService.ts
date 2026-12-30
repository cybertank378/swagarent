// Files: src/modules/auth/application/services/JwtService.ts

import { jwtVerify, SignJWT } from "jose";

import { getRequiredEnv } from "@/core/env";
import type {
    JwtInterface,
    JwtPayload,
    JwtVerifyResult,
} from "@/modules/auth/domain/interfaces/JwtInterfaces";

export class JwtService implements JwtInterface {
    private accessSecretCache: Uint8Array | null = null;
    private refreshSecretCache: Uint8Array | null = null;

    private getAccessSecret(): Uint8Array {
        if (!this.accessSecretCache) {
            this.accessSecretCache = new TextEncoder().encode(getRequiredEnv("JWT_ACCESS_SECRET"));
        }
        return this.accessSecretCache;
    }

    private getRefreshSecret(): Uint8Array {
        if (!this.refreshSecretCache) {
            this.refreshSecretCache = new TextEncoder().encode(
                getRequiredEnv("JWT_REFRESH_SECRET")
            );
        }
        return this.refreshSecretCache;
    }

    async generateAccessToken(payload: JwtPayload): Promise<string> {
        return new SignJWT({
            ...payload,
        })
            .setProtectedHeader({
                alg: "HS256",
            })
            .setIssuedAt()
            .setExpirationTime("1d")
            .sign(this.getAccessSecret());
    }

    async generateRefreshToken(payload: JwtPayload): Promise<string> {
        return new SignJWT({
            ...payload,
        })
            .setProtectedHeader({
                alg: "HS256",
            })
            .setIssuedAt()
            .setExpirationTime("7d")
            .sign(this.getRefreshSecret());
    }

    async verifyAccessToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>> {
        const { payload } = await jwtVerify(token, this.getAccessSecret());

        return {
            payload: payload as T,
        };
    }

    async verifyRefreshToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>> {
        const { payload } = await jwtVerify(token, this.getRefreshSecret());

        return {
            payload: payload as T,
        };
    }
}
