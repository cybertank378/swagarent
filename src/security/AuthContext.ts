// Files: src/security/AuthContext.ts

import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

import { getEnv } from "@/core/env";
import { type AppRole, isAppRole } from "@/security/rbacConfig";

export const ACCESS_TOKEN_COOKIE = "access_token";

export interface AuthUser {
    sub: string;
    email: string;
    role: AppRole;
}

function getAccessSecret(): Uint8Array | null {
    const secret = getEnv().JWT_ACCESS_SECRET ?? process.env.JWT_SECRET;
    if (!secret) {
        return null;
    }
    return new TextEncoder().encode(secret);
}

function parseAuthUser(payload: unknown): AuthUser | null {
    if (typeof payload !== "object" || payload === null) {
        return null;
    }

    const candidate = payload as Record<string, unknown>;
    if (
        typeof candidate.sub !== "string" ||
        typeof candidate.email !== "string" ||
        typeof candidate.role !== "string" ||
        !isAppRole(candidate.role)
    ) {
        return null;
    }

    return {
        sub: candidate.sub,
        email: candidate.email,
        role: candidate.role,
    };
}

export function extractTokenFromRequest(request: NextRequest): string | null {
    const authHeader = request.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
        const bearerToken = authHeader.slice(7).trim();
        if (bearerToken) {
            return bearerToken;
        }
    }

    const cookieToken = request.cookies.get(ACCESS_TOKEN_COOKIE)?.value?.trim();
    return cookieToken || null;
}

export async function verifyToken(token: string): Promise<AuthUser | null> {
    const secret = getAccessSecret();
    if (!secret) {
        return null;
    }

    try {
        const { payload } = await jwtVerify(token, secret);
        return parseAuthUser(payload);
    } catch {
        return null;
    }
}

export async function getAuthContext(request: NextRequest): Promise<AuthUser | null> {
    const token = extractTokenFromRequest(request);
    if (!token) {
        return null;
    }

    return verifyToken(token);
}

export async function getServerAuthContext(): Promise<AuthUser | null> {
    const store = await cookies();
    const token = store.get(ACCESS_TOKEN_COOKIE)?.value?.trim();
    if (!token) {
        return null;
    }

    return verifyToken(token);
}
