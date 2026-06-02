//Files: src/core/utils/retry.ts

type RetryOptions = {
    maxAttempts?: number; // default 3
    baseDelayMs?: number; // default 50ms
    maxDelayMs?: number; // default 500ms
};

export async function withRetry<T>(
    work: (attempt: number) => Promise<T>,
    opts: RetryOptions = {}
): Promise<T> {
    const maxAttempts = opts.maxAttempts ?? 3;
    const baseDelay = opts.baseDelayMs ?? 50;
    const maxDelay = opts.maxDelayMs ?? 500;

    let lastError: unknown;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            return await work(attempt);
        } catch (err) {
            lastError = err;

            // hanya retry jika bukan attempt terakhir
            if (attempt === maxAttempts) break;

            // exponential backoff + jitter
            const exp = Math.min(baseDelay * 2 ** (attempt - 1), maxDelay);
            const jitter = Math.floor(Math.random() * 30);
            const delay = exp + jitter;

            await new Promise((r) => setTimeout(r, delay));
        }
    }

    throw lastError;
}
