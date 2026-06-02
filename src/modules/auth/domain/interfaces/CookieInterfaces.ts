//Files: src/modules/auth/domain/interfaces/CookieInterfaces.ts

// src/modules/auth/domain/interfaces/CookieInterfaces.ts

export interface CookieOptions {
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: "strict" | "lax" | "none";
    path?: string;
    maxAge?: number;
}

export interface CookieInterface {
    set(name: string, value: string, options?: CookieOptions): Promise<void>;

    get(name: string): Promise<string | undefined>;

    delete(name: string): Promise<void>;
}
