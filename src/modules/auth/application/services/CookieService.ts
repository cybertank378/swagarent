//Files: src/modules/auth/application/services/CookieService.ts
// src/modules/auth/application/services/CookieService.ts

import { cookies } from "next/headers";

import type { CookieInterface, CookieOptions } from "../../domain/interfaces/CookieInterfaces";

export class CookieService implements CookieInterface {
    async set(name: string, value: string, options?: CookieOptions): Promise<void> {
        const store = await cookies();

        store.set(name, value, {
            httpOnly: options?.httpOnly ?? true,

            secure: options?.secure ?? process.env.NODE_ENV === "production",

            sameSite: options?.sameSite ?? "lax",

            path: options?.path ?? "/",

            maxAge: options?.maxAge ?? 60 * 60 * 24,
        });
    }

    async get(name: string): Promise<string | undefined> {
        const store = await cookies();

        return store.get(name)?.value;
    }

    async delete(name: string): Promise<void> {
        const store = await cookies();

        store.delete(name);
    }
}
