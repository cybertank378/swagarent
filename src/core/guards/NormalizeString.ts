//Files: src/core/guards/NormalizeString.ts
export function normalizeString(value?: string | null): string | null {
    if (!value) return null;
    const v = value.trim();
    return v === "" ? null : v;
}
