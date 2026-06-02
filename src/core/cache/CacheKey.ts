//Files: src/core/cache/CacheKey.ts

import crypto from "crypto";
import { CacheVersion } from "./CacheVersion";

function hash(input: unknown): string {
    return crypto.createHash("md5").update(JSON.stringify(input)).digest("hex");
}

export class CacheKey {
    static async build(namespace: string, params: unknown): Promise<string> {
        const version = await CacheVersion.get(namespace);
        const h = hash(params);

        return `${namespace}:v${version}:${h}`;
    }
}
