//Files: src/core/cache/CacheService.ts

import { redis } from "@/libs/redis";

const TTL = 60;

export class CacheService {
    static async get<T>(key: string): Promise<T | null> {
        const raw = await redis.get(key);
        if (!raw) return null;
        return JSON.parse(raw) as T;
    }

    static async set(key: string, value: unknown) {
        await redis.set(key, JSON.stringify(value), {
            EX: TTL,
        });
    }

    static async del(key: string) {
        await redis.del(key);
    }
}
