// Files: src/core/errors/ValidationError.ts
import { AppError } from "@/core/errors/AppError";

export class ValidationError extends AppError {
    constructor(fieldErrors: Record<string, string[]>) {
        super("Validation error", 400, "VALIDATION_ERROR", { fieldErrors });
    }
}
