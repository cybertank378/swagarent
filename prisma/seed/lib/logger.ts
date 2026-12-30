// Files: prisma/seed/lib/logger.ts

export function logInfo(message: string): void {
    console.log(`[SEED] ${message}`);
}

export function logSuccess(message: string): void {
    console.log(`[SEED OK] ${message}`);
}

export function logSkip(message: string): void {
    console.log(`[SEED SKIP] ${message}`);
}

export function logError(message: string, error?: unknown): void {
    console.error(`[SEED ERROR] ${message}`, error ?? "");
}
