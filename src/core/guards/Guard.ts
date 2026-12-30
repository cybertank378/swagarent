//Files: src/core/guards/Guard.ts

export class Guard {
    static againstNullOrUndefined(value: unknown, argumentName: string) {
        if (value === null || value === undefined) {
            return {
                succeeded: false,
                message: `${argumentName} tidak boleh kosong`,
            };
        }
        return { succeeded: true };
    }
}
