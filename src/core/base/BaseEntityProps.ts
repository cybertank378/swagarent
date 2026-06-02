//Files: src/core/base/BaseEntityProps.ts

export interface BaseEntityProps {
    id?: string;

    createdAt?: Date;

    updatedAt?: Date | null;

    deletedAt?: Date | null;
}
