// Files: src/proxy.ts

import { type NextRequest, NextResponse } from "next/server";

import { getAuthContext } from "@/security/AuthContext";
import { checkRateLimit } from "@/security/rateLimiter";
import { ADMIN_ONLY_DASHBOARD_PREFIXES } from "@/security/rbacConfig";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

const RATE_LIMITED_POST_ROUTES: ReadonlyArray<{
    prefix: string;
    limit: number;
    windowMs: number;
}> = [
    { prefix: "/api/auth/login", limit: 10, windowMs: 60_000 },
    { prefix: "/api/auth/register", limit: 6, windowMs: 60_000 },
    { prefix: "/api/auth/forgot-password", limit: 5, windowMs: 60_000 },
    { prefix: "/api/auth/reset-password", limit: 5, windowMs: 60_000 },
    { prefix: "/api/booking", limit: 15, windowMs: 60_000 },
];

function getClientIp(request: NextRequest): string {
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) {
        return forwarded.split(",")[0]?.trim() || "unknown";
    }
    return request.headers.get("x-real-ip") ?? "unknown";
}

function applySecurityHeaders(response: NextResponse): NextResponse {
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    if (process.env.NODE_ENV === "production") {
        response.headers.set(
            "Strict-Transport-Security",
            "max-age=63072000; includeSubDomains; preload"
        );
    }
    return response;
}

function redirectToLogin(request: NextRequest): NextResponse {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return applySecurityHeaders(NextResponse.redirect(loginUrl));
}

function isAdminOnlyDashboardRoute(pathname: string): boolean {
    return ADMIN_ONLY_DASHBOARD_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
    const { pathname } = request.nextUrl;

    // 0. Rate limiting for sensitive POST endpoints
    if (request.method === "POST") {
        const rule = RATE_LIMITED_POST_ROUTES.find(
            (item) => pathname === item.prefix || pathname.startsWith(`${item.prefix}/`)
        );
        if (rule) {
            const clientIp = getClientIp(request);
            const result = checkRateLimit(`${rule.prefix}:${clientIp}`, rule.limit, rule.windowMs);
            if (!result.allowed) {
                const response = NextResponse.json(
                    {
                        error: "TOO_MANY_REQUESTS",
                        message: `Terlalu banyak permintaan. Silakan coba lagi dalam ${result.retryAfterSeconds} detik.`,
                    },
                    { status: 429 }
                );
                response.headers.set("Retry-After", String(result.retryAfterSeconds));
                return applySecurityHeaders(response);
            }
        }
    }

    // 1. Admin panel routes (/admin/*)
    if (pathname.startsWith("/admin")) {
        const user = await getAuthContext(request);

        if (!user) {
            return redirectToLogin(request);
        }

        if (user.role !== "ADMIN") {
            return applySecurityHeaders(NextResponse.redirect(new URL("/", request.url)));
        }

        return applySecurityHeaders(NextResponse.next());
    }

    // 2. Protected dashboard routes (/dashboard/*)
    if (pathname.startsWith("/dashboard")) {
        const user = await getAuthContext(request);

        if (!user) {
            return redirectToLogin(request);
        }

        if (isAdminOnlyDashboardRoute(pathname) && user.role !== "ADMIN") {
            return applySecurityHeaders(NextResponse.redirect(new URL("/dashboard", request.url)));
        }

        return applySecurityHeaders(NextResponse.next());
    }

    // 3. Mutating API endpoints (/api/vehicle/*, /api/cms/*, /api/booking/*, /api/files/*)
    const isProtectedApi =
        pathname.startsWith("/api/heroes") ||
        pathname.startsWith("/api/roles") ||
        pathname.startsWith("/api/permissions") ||
        pathname.startsWith("/api/menus") ||
        pathname.startsWith("/api/audit-logs") ||
        pathname.startsWith("/api/vehicle") ||
        pathname.startsWith("/api/cms") ||
        pathname.startsWith("/api/destinations") ||
        pathname.startsWith("/api/settings") ||
        pathname.startsWith("/api/users") ||
        pathname.startsWith("/api/booking") ||
        pathname.startsWith("/api/files");

    if (isProtectedApi && MUTATING_METHODS.has(request.method)) {
        const user = await getAuthContext(request);

        if (!user) {
            return applySecurityHeaders(
                NextResponse.json(
                    {
                        error: "UNAUTHORIZED",
                        message: "Autentikasi diperlukan",
                    },
                    { status: 401 }
                )
            );
        }

        const isAdminRequired =
            pathname.startsWith("/api/heroes") ||
            pathname.startsWith("/api/roles") ||
            pathname.startsWith("/api/permissions") ||
            pathname.startsWith("/api/menus") ||
            pathname.startsWith("/api/audit-logs") ||
            pathname.startsWith("/api/vehicle") ||
            pathname.startsWith("/api/cms") ||
            pathname.startsWith("/api/destinations") ||
            pathname.startsWith("/api/settings") ||
            pathname.startsWith("/api/users") ||
            (pathname.startsWith("/api/booking") && request.method !== "POST");

        if (isAdminRequired && user.role !== "ADMIN") {
            return applySecurityHeaders(
                NextResponse.json(
                    {
                        error: "FORBIDDEN",
                        message: "Hanya ADMIN yang diizinkan melakukan aksi ini",
                    },
                    { status: 403 }
                )
            );
        }

        return applySecurityHeaders(NextResponse.next());
    }

    return applySecurityHeaders(NextResponse.next());
}

export const config = {
    matcher: [
        "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
    ],
};
