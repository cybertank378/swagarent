// Files: src/security/__tests__/policyEngine.test.ts

import { SignJWT } from "jose";
import { NextRequest } from "next/server";
import { beforeAll, describe, expect, it } from "vitest";

import { Permissions } from "@/security/Permissions";
import { canAccess, requireAdmin, requireAuth, requirePermission } from "@/security/policyEngine";
import { ensureOwnerOrAdmin } from "@/security/scopeGuard";

const TEST_SECRET = "unit-test-jwt-secret-minimum-32-chars";

async function signTestToken(
    sub: string,
    email: string,
    role: "ADMIN" | "CUSTOMER"
): Promise<string> {
    return new SignJWT({ sub, email, role })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("1h")
        .sign(new TextEncoder().encode(TEST_SECRET));
}

function makeRequest(token?: string): NextRequest {
    const headers = new Headers();
    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }
    return new NextRequest("http://localhost:3000/api/test", { headers });
}

describe("RBAC policyEngine & scopeGuard", () => {
    beforeAll(() => {
        process.env.JWT_ACCESS_SECRET = TEST_SECRET;
    });

    it("distinguishes ADMIN vs CUSTOMER permissions", () => {
        const admin = { sub: "a1", email: "admin@test.com", role: "ADMIN" as const };
        const customer = { sub: "c1", email: "cust@test.com", role: "CUSTOMER" as const };

        expect(canAccess(admin, Permissions.VEHICLE_DELETE)).toBe(true);
        expect(canAccess(admin, Permissions.USER_MANAGE)).toBe(true);
        expect(canAccess(customer, Permissions.VEHICLE_DELETE)).toBe(false);
        expect(canAccess(customer, Permissions.BOOKING_READ_OWN)).toBe(true);
    });

    it("returns 401 when no token is provided", async () => {
        const result = await requireAuth(makeRequest());
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.response.status).toBe(401);
        }
    });

    it("allows ADMIN and rejects CUSTOMER with 403 on requireAdmin", async () => {
        const adminToken = await signTestToken("admin-1", "admin@test.com", "ADMIN");
        const customerToken = await signTestToken("cust-1", "cust@test.com", "CUSTOMER");

        const adminRes = await requireAdmin(makeRequest(adminToken));
        expect(adminRes.ok).toBe(true);

        const customerRes = await requireAdmin(makeRequest(customerToken));
        expect(customerRes.ok).toBe(false);
        if (!customerRes.ok) {
            expect(customerRes.response.status).toBe(403);
        }
    });

    it("enforces fine-grained permission checks", async () => {
        const customerToken = await signTestToken("cust-1", "cust@test.com", "CUSTOMER");

        const allowed = await requirePermission(
            makeRequest(customerToken),
            Permissions.BOOKING_CREATE
        );
        expect(allowed.ok).toBe(true);

        const denied = await requirePermission(
            makeRequest(customerToken),
            Permissions.SETTINGS_MANAGE
        );
        expect(denied.ok).toBe(false);
        if (!denied.ok) {
            expect(denied.response.status).toBe(403);
        }
    });

    it("enforces ownership scoping for CUSTOMER while allowing ADMIN", () => {
        const admin = { sub: "admin-1", email: "admin@test.com", role: "ADMIN" as const };
        const customer = { sub: "cust-1", email: "cust@test.com", role: "CUSTOMER" as const };

        expect(ensureOwnerOrAdmin(admin, "other-user").ok).toBe(true);
        expect(ensureOwnerOrAdmin(customer, "cust-1").ok).toBe(true);

        const blocked = ensureOwnerOrAdmin(customer, "other-user");
        expect(blocked.ok).toBe(false);
        if (!blocked.ok) {
            expect(blocked.response.status).toBe(403);
        }
    });
});
