// Files: prisma/seed/lib/password.ts

import { hash } from "bcrypt-ts";

const DEFAULT_SALT_ROUNDS = 10;

export async function hashSeedPassword(plainPassword: string): Promise<string> {
    if (!plainPassword || plainPassword.length < 6) {
        throw new Error("Seed password must be at least 6 characters");
    }

    return hash(plainPassword, DEFAULT_SALT_ROUNDS);
}
