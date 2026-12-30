// Files: src/security/__tests__/rateLimiter.test.ts

import { beforeEach, describe, expect, it } from "vitest";

import { checkRateLimit, resetRateLimitBuckets } from "@/security/rateLimiter";

describe("rateLimiter", () => {
    beforeEach(() => {
        resetRateLimitBuckets();
    });

    it("mengizinkan permintaan selama masih di bawah batas", () => {
        const now = 1_000;
        const first = checkRateLimit("/api/auth/login:127.0.0.1", 2, 60_000, now);
        const second = checkRateLimit("/api/auth/login:127.0.0.1", 2, 60_000, now + 100);

        expect(first.allowed).toBe(true);
        expect(first.remaining).toBe(1);
        expect(second.allowed).toBe(true);
        expect(second.remaining).toBe(0);
    });

    it("menolak permintaan saat melebihi batas dan mengembalikan retryAfterSeconds", () => {
        const now = 1_000;
        checkRateLimit("/api/auth/login:127.0.0.1", 2, 60_000, now);
        checkRateLimit("/api/auth/login:127.0.0.1", 2, 60_000, now + 100);
        const blocked = checkRateLimit("/api/auth/login:127.0.0.1", 2, 60_000, now + 500);

        expect(blocked.allowed).toBe(false);
        expect(blocked.remaining).toBe(0);
        expect(blocked.retryAfterSeconds).toBeGreaterThanOrEqual(59);
    });

    it("mereset kuota setelah window berakhir", () => {
        const now = 1_000;
        checkRateLimit("/api/booking:127.0.0.1", 1, 10_000, now);
        expect(checkRateLimit("/api/booking:127.0.0.1", 1, 10_000, now + 1_000).allowed).toBe(
            false
        );
        expect(checkRateLimit("/api/booking:127.0.0.1", 1, 10_000, now + 10_001).allowed).toBe(
            true
        );
    });
});
