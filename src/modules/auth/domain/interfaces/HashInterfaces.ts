//Files: src/modules/auth/domain/interfaces/HashInterfaces.ts

export interface HashInterface {
    hash(value: string): Promise<string>;

    compare(value: string, hashedValue: string): Promise<boolean>;
}
