// Files: src/security/scopeGuard.ts

import { NextResponse } from "next/server";

import type { AuthUser } from "@/security/AuthContext";
import type { PolicyResult } from "@/security/policyEngine";

export function isAdmin(user: AuthUser): boolean {
    return user.role === "ADMIN";
}

export function getScopedUserFilter(user: AuthUser): { userId?: string } {
    if (isAdmin(user)) {
        return {};
    }

    return { userId: user.sub };
}

export function ensureOwnerOrAdmin(
    user: AuthUser,
    ownerUserId: string,
    message = "Anda tidak memiliki izin mengakses resource milik pengguna lain"
): PolicyResult {
    if (isAdmin(user) || user.sub === ownerUserId) {
        return { ok: true, user };
    }

    return {
        ok: false,
        response: NextResponse.json(
            {
                error: "FORBIDDEN",
                message,
            },
            { status: 403 }
        ),
    };
}
