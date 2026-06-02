//Files: src/core/base/BaseEntity.ts

import type { BaseEntityProps } from "@/core/base/BaseEntityProps";

export abstract class BaseEntity {
    protected id?: string;

    protected createdAt?: Date;

    protected updatedAt?: Date | null;

    protected deletedAt?: Date | null;

    constructor(props: BaseEntityProps) {
        this.id = props.id;

        this.createdAt = props.createdAt ?? new Date();

        this.updatedAt = props.updatedAt ?? null;

        this.deletedAt = props.deletedAt ?? null;
    }

    /* =========================================================
   ID
   ========================================================= */

    getId(): string {
        if (!this.id) {
            throw new Error(`${this.constructor.name} id is not defined`);
        }

        return this.id;
    }

    /* =========================================================
   CREATED AT
   ========================================================= */

    getCreatedAt(): Date | undefined {
        return this.createdAt;
    }

    /* =========================================================
   UPDATED AT
   ========================================================= */

    getUpdatedAt(): Date | null | undefined {
        return this.updatedAt;
    }

    /* =========================================================
   DELETED AT
   ========================================================= */

    getDeletedAt(): Date | null | undefined {
        return this.deletedAt;
    }

    /* =========================================================
   HELPERS
   ========================================================= */

    isDeleted(): boolean {
        return !!this.deletedAt;
    }

    restore(): void {
        this.deletedAt = null;
    }

    touch(): void {
        this.updatedAt = new Date();
    }
}
