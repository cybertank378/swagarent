// Files: src/security/rateLimiter.ts

interface RateLimitEntry {
    count: number;
    resetAt: number;
}

export interface RateLimitResult {
    allowed: boolean;
    remaining: number;
    retryAfterSeconds: number;
}

const buckets = new Map<string, RateLimitEntry>();

const CLEANUP_THRESHOLD = 5000;

function cleanupExpired(now: number): void {
    if (buckets.size < CLEANUP_THRESHOLD) return;
    for (const [key, entry] of buckets.entries()) {
        if (entry.resetAt <= now) {
            buckets.delete(key);
        }
    }
}

export function checkRateLimit(
    key: string,
    limit: number,
    windowMs: number,
    now: number = Date.now()
): RateLimitResult {
    cleanupExpired(now);

    const existing = buckets.get(key);
    if (!existing || existing.resetAt <= now) {
        buckets.set(key, { count: 1, resetAt: now + windowMs });
        return {
            allowed: true,
            remaining: Math.max(0, limit - 1),
            retryAfterSeconds: Math.ceil(windowMs / 1000),
        };
    }

    if (existing.count >= limit) {
        return {
            allowed: false,
            remaining: 0,
            retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
        };
    }

    existing.count += 1;
    return {
        allowed: true,
        remaining: Math.max(0, limit - existing.count),
        retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
}

export function resetRateLimitBuckets(): void {
    buckets.clear();
}
