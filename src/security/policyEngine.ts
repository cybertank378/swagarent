// Files: src/security/policyEngine.ts

import { type NextRequest, NextResponse } from "next/server";

import { type AuthUser, getAuthContext } from "@/security/AuthContext";
import type { Permission } from "@/security/Permissions";
import { type AppRole, hasPermission } from "@/security/rbacConfig";

export interface PolicySuccess {
    ok: true;
    user: AuthUser;
}

export interface PolicyFailure {
    ok: false;
    response: NextResponse;
}

export type PolicyResult = PolicySuccess | PolicyFailure;

export function canAccess(user: AuthUser, permission: Permission): boolean {
    return hasPermission(user.role, permission);
}

export async function requireAuth(request: NextRequest): Promise<PolicyResult> {
    const user = await getAuthContext(request);
    if (!user) {
        return {
            ok: false,
            response: NextResponse.json(
                {
                    error: "UNAUTHORIZED",
                    message: "Autentikasi diperlukan",
                },
                { status: 401 }
            ),
        };
    }

    return { ok: true, user };
}

export async function requireRole(
    request: NextRequest,
    allowedRoles: readonly AppRole[]
): Promise<PolicyResult> {
    const auth = await requireAuth(request);
    if (!auth.ok) {
        return auth;
    }

    if (!allowedRoles.includes(auth.user.role)) {
        return {
            ok: false,
            response: NextResponse.json(
                {
                    error: "FORBIDDEN",
                    message: "Anda tidak memiliki izin untuk mengakses resource ini",
                },
                { status: 403 }
            ),
        };
    }

    return auth;
}

export async function requirePermission(
    request: NextRequest,
    permission: Permission
): Promise<PolicyResult> {
    const auth = await requireAuth(request);
    if (!auth.ok) {
        return auth;
    }

    if (!canAccess(auth.user, permission)) {
        return {
            ok: false,
            response: NextResponse.json(
                {
                    error: "FORBIDDEN",
                    message: "Akses ditolak: izin tidak mencukupi",
                },
                { status: 403 }
            ),
        };
    }

    return auth;
}

export async function requireAdmin(request: NextRequest): Promise<PolicyResult> {
    return requireRole(request, ["ADMIN"]);
}
