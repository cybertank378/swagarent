//Files: src/modules/auth/application/services/HashService.ts

import { compare, hash } from "bcrypt-ts";

import type { HashInterface } from "@/modules/auth/domain/interfaces/HashInterfaces";

export class HashService implements HashInterface {
    private readonly saltRounds = 12;

    async hash(value: string): Promise<string> {
        return hash(value, this.saltRounds);
    }

    async compare(value: string, hashedValue: string): Promise<boolean> {
        return compare(value, hashedValue);
    }
}
