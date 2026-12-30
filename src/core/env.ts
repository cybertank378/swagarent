// Files: src/core/env.ts

import { z } from "zod";

const nonEmptyOptional = z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().min(1).optional()
);

const urlOptional = z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.url().optional()
);

export const EnvSchema = z.object({
    // Runtime & App
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
    APP_URL: urlOptional,

    // Database
    DATABASE_URL: nonEmptyOptional,

    // JWT Authentication
    JWT_ACCESS_SECRET: nonEmptyOptional,
    JWT_REFRESH_SECRET: nonEmptyOptional,

    // Redis Cache
    REDIS_URL: nonEmptyOptional,

    // Storage (Cloudflare R2 / S3 / Local fallback)
    STORAGE_DRIVER: z.enum(["local", "r2"]).default("local"),
    R2_ENDPOINT: nonEmptyOptional,
    R2_ACCESS_KEY_ID: nonEmptyOptional,
    R2_SECRET_ACCESS_KEY: nonEmptyOptional,
    R2_BUCKET_NAME: nonEmptyOptional,
    R2_PUBLIC_URL: nonEmptyOptional,
});

export type AppEnv = z.infer<typeof EnvSchema>;

export const R2EnvSchema = z.object({
    R2_ENDPOINT: z.url({ error: "R2_ENDPOINT harus berupa URL yang valid" }),
    R2_ACCESS_KEY_ID: z.string().min(1, { error: "R2_ACCESS_KEY_ID wajib diisi" }),
    R2_SECRET_ACCESS_KEY: z.string().min(1, { error: "R2_SECRET_ACCESS_KEY wajib diisi" }),
    R2_BUCKET_NAME: z.string().min(1, { error: "R2_BUCKET_NAME wajib diisi" }),
    R2_PUBLIC_URL: z.url({ error: "R2_PUBLIC_URL harus berupa URL yang valid" }),
});

export type R2Env = z.infer<typeof R2EnvSchema>;

function parseEnv(source: Record<string, string | undefined>): AppEnv {
    const parsed = EnvSchema.safeParse({
        NODE_ENV: source.NODE_ENV,
        APP_URL: source.APP_URL,
        DATABASE_URL: source.DATABASE_URL,
        JWT_ACCESS_SECRET: source.JWT_ACCESS_SECRET,
        JWT_REFRESH_SECRET: source.JWT_REFRESH_SECRET,
        REDIS_URL: source.REDIS_URL,
        STORAGE_DRIVER: source.STORAGE_DRIVER,
        R2_ENDPOINT: source.R2_ENDPOINT,
        R2_ACCESS_KEY_ID: source.R2_ACCESS_KEY_ID,
        R2_SECRET_ACCESS_KEY: source.R2_SECRET_ACCESS_KEY,
        R2_BUCKET_NAME: source.R2_BUCKET_NAME,
        R2_PUBLIC_URL: source.R2_PUBLIC_URL,
    });

    if (!parsed.success) {
        const details = parsed.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
        throw new Error(`Invalid environment variables: ${details}`);
    }

    return parsed.data;
}

export const env: AppEnv = parseEnv(process.env);

export function getEnv(): AppEnv {
    return parseEnv(process.env);
}

export function getRequiredEnv<K extends keyof AppEnv>(key: K): NonNullable<AppEnv[K]> {
    const current = parseEnv(process.env);
    const value = current[key];

    if (value === undefined || value === null || value === "") {
        throw new Error(`Missing required environment variable: ${String(key)}`);
    }

    return value as NonNullable<AppEnv[K]>;
}

export function getR2Env(): R2Env {
    const parsed = R2EnvSchema.safeParse({
        R2_ENDPOINT: process.env.R2_ENDPOINT,
        R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID,
        R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY,
        R2_BUCKET_NAME: process.env.R2_BUCKET_NAME,
        R2_PUBLIC_URL: process.env.R2_PUBLIC_URL,
    });

    if (!parsed.success) {
        const details = parsed.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
        throw new Error(`Invalid Cloudflare R2 environment variables: ${details}`);
    }

    return parsed.data;
}
