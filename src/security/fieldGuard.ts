// Files: src/security/fieldGuard.ts

export function pickAllowedFields<T extends Record<string, unknown>, K extends keyof T>(
    source: T,
    allowedKeys: readonly K[]
): Pick<T, K> {
    const result = {} as Pick<T, K>;

    for (const key of allowedKeys) {
        if (key in source) {
            result[key] = source[key];
        }
    }

    return result;
}

export function omitSensitiveFields<T extends Record<string, unknown>, K extends keyof T>(
    source: T,
    sensitiveKeys: readonly K[]
): Omit<T, K> {
    const copy: Record<string, unknown> = { ...source };

    for (const key of sensitiveKeys) {
        delete copy[String(key)];
    }

    return copy as Omit<T, K>;
}
