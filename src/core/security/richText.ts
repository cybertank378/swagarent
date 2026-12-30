// Files: src/core/security/richText.ts

export function isSafeRichTextHref(href: string): boolean {
    const trimmed = href.trim();
    if (!trimmed) return false;
    if (trimmed.startsWith("/") || trimmed.startsWith("#")) return true;

    try {
        const parsed = new URL(trimmed);
        return (
            parsed.protocol === "https:" ||
            parsed.protocol === "http:" ||
            parsed.protocol === "mailto:"
        );
    } catch {
        return false;
    }
}
