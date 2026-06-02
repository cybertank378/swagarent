//Files: src/core/cache/CacheVersion.ts
import { redis } from "@/libs/redis";

export class CacheVersion {
    static async get(namespace: string): Promise<number> {
        const key = `cache:version:${namespace}`;
        const v = await redis.get(key);
        return v ? Number(v) : 1;
    }

    static async bump(namespace: string): Promise<void> {
        const key = `cache:version:${namespace}`;
        await redis.incr(key);
    }
}
