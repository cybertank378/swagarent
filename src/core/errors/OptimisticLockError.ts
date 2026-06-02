//Files: src/core/errors/OptimisticLockError.ts

export class OptimisticLockError extends Error {
    constructor(message = "Optimistic lock conflict") {
        super(message);
        this.name = "OptimisticLockError";
    }
}
