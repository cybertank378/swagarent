// Files: src/core/utils/sanitizeHtml.ts

const SCRIPT_STYLE_BLOCK_REGEX = /<(script|style|iframe|object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi;
const EVENT_HANDLER_REGEX = /\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;
const JAVASCRIPT_PROTOCOL_REGEX = /\b(javascript|vbscript|data):/gi;
const HTML_TAG_REGEX = /<[^>]+>/g;

/**
 * Sanitasi konten HTML/rich-text dari CMS untuk mencegah XSS sebelum dirender.
 */
export function sanitizeHtml(input: string): string {
    return input
        .replace(SCRIPT_STYLE_BLOCK_REGEX, "")
        .replace(EVENT_HANDLER_REGEX, "")
        .replace(JAVASCRIPT_PROTOCOL_REGEX, "")
        .trim();
}

/**
 * Strips seluruh tag HTML untuk field teks polos seperti judul, alamat, dan highlight.
 */
export function sanitizePlainText(input: string): string {
    return sanitizeHtml(input).replace(HTML_TAG_REGEX, "").trim();
}

/**
 * Validasi URL aman (hanya path relatif "/", http://, atau https://).
 */
export function sanitizeSafeUrl(input: string): string {
    const trimmed = input.trim();
    if (
        trimmed.startsWith("/") ||
        trimmed.startsWith("https://") ||
        trimmed.startsWith("http://")
    ) {
        return trimmed;
    }
    return "";
}
