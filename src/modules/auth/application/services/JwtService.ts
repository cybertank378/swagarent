//Files: src/modules/auth/application/services/JwtService.ts
import { jwtVerify, SignJWT } from "jose";

import { getRequiredEnv } from "@/core/env";
import type {
    JwtInterface,
    JwtPayload,
    JwtVerifyResult,
} from "@/modules/auth/domain/interfaces/JwtInterfaces";

export class JwtService implements JwtInterface {
    private readonly accessSecret: Uint8Array;

    private readonly refreshSecret: Uint8Array;

    constructor() {
        const accessSecret = getRequiredEnv("JWT_ACCESS_SECRET");

        const refreshSecret = getRequiredEnv("JWT_REFRESH_SECRET");

        this.accessSecret = new TextEncoder().encode(accessSecret);

        this.refreshSecret = new TextEncoder().encode(refreshSecret);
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
            .sign(this.accessSecret);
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
            .sign(this.refreshSecret);
    }

    async verifyAccessToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>> {
        const { payload } = await jwtVerify(token, this.accessSecret);

        return {
            payload: payload as T,
        };
    }

    async verifyRefreshToken<T = JwtPayload>(token: string): Promise<JwtVerifyResult<T>> {
        const { payload } = await jwtVerify(token, this.refreshSecret);

        return {
            payload: payload as T,
        };
    }
}
