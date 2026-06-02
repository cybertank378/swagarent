//Files: src/core/errors/NotFoundError.ts
// Files: src/core/errors/NotFoundError.ts
import type { ApiError } from "@/core/errors/ApiError";

export class NotFoundError extends Error implements ApiError {
    statusCode: number;
    code?: number;
    fieldErrors?: Record<string, string[]>;
    details?: unknown;

    constructor(message = "Data tidak ditemukan") {
        super(message);
        this.name = "NotFoundError";
        this.statusCode = 404;
    }
}
