//Files: src/core/base/Result.ts
// Files: src/core/base/Result.ts

import type { AppError } from "@/core/errors/AppError";

export class Result<T> {
    public readonly isSuccess: boolean;
    public readonly isFailure: boolean;
    private readonly value: T | null;
    private readonly error: AppError | null;

    private constructor(isSuccess: boolean, value: T | null, error: AppError | null) {
        this.isSuccess = isSuccess;
        this.isFailure = !isSuccess;
        this.value = value;
        this.error = error;
    }

    static ok<T>(value: T): Result<T> {
        return new Result<T>(true, value, null);
    }

    static fail<T>(error: AppError): Result<T> {
        return new Result<T>(false, null, error);
    }

    getValue(): T {
        if (!this.isSuccess || this.value === null) {
            throw new Error("Cannot get value from a failed result");
        }
        return this.value;
    }

    getError(): AppError {
        if (this.isSuccess || this.error === null) {
            throw new Error("Cannot get error from a successful result");
        }
        return this.error;
    }
}
