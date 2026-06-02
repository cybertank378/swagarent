//Files: src/core/base/BaseValueObject.ts
export abstract class BaseValueObject<T> {
    protected readonly props: T;

    protected constructor(props: T) {
        this.props = Object.freeze(props);
    }

    toObject(): T {
        return { ...this.props };
    }
}
