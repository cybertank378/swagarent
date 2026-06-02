//src/modules/shared/errors/AppError.ts
/**
 * AppError — centralized custom error handler
 * for all domain, application, and infrastructure layers.
 */
export interface AppErrorJSON {
    success: false;
    message: string;
    code: string;
    details: unknown;
    timestamp: string;
}

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly code: string;
    public readonly details: unknown;
    public readonly timestamp: string;

    constructor(message: string, statusCode = 400, code = "APP_ERROR", details: unknown = null) {
        super(message);

        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        this.timestamp = new Date().toISOString();

        Object.setPrototypeOf(this, AppError.prototype);
    }

    toJSON(): AppErrorJSON {
        return {
            success: false,
            message: this.message,
            code: this.code,
            details: this.details,
            timestamp: this.timestamp,
        };
    }
}
