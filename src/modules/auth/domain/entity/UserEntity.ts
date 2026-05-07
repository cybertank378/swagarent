//Files: src/modules/auth/domain/entity/UserEntity.ts
// src/modules/auth/domain/entity/UserEntity.ts

import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

import { Role } from "@/libs/enums";

/* =========================================================
 USER ENTITY
 ========================================================= */

export interface UserEntityProps
    extends BaseEntityProps {
    name: string;

    email: string;

    password: string;

    image?: string | null;

    emailVerified?: Date | null;

    resetToken?: string | null;

    resetTokenExpires?: Date | null;

    verifyToken?: string | null;

    verifyTokenExpires?: Date | null;

    role: Role;

    createdBy?: string | null;

    updatedBy?: string | null;

    deletedBy?: string | null;
}

export class UserEntity extends BaseEntity {
    private name: string;

    private email: string;

    private password: string;

    private image?: string | null;

    private emailVerified?: Date | null;

    private resetToken?: string | null;

    private resetTokenExpires?: Date | null;

    private verifyToken?: string | null;

    private verifyTokenExpires?: Date | null;

    private role: Role;

    private createdBy?: string | null;

    private updatedBy?: string | null;

    private deletedBy?: string | null;

    constructor(
        props: UserEntityProps,
    ) {
        super(props);

        this.name =
            props.name;

        this.email =
            props.email;

        this.password =
            props.password;

        this.image =
            props.image ??
            null;

        this.emailVerified =
            props.emailVerified ??
            null;

        this.resetToken =
            props.resetToken ??
            null;

        this.resetTokenExpires =
            props.resetTokenExpires ??
            null;

        this.verifyToken =
            props.verifyToken ??
            null;

        this.verifyTokenExpires =
            props.verifyTokenExpires ??
            null;

        this.role =
            props.role;

        this.createdBy =
            props.createdBy ??
            null;

        this.updatedBy =
            props.updatedBy ??
            null;

        this.deletedBy =
            props.deletedBy ??
            null;
    }

    /* =====================================================
     GETTERS
    ===================================================== */

    getName(): string {
        return this.name;
    }

    getEmail(): string {
        return this.email;
    }

    getPassword(): string {
        return this.password;
    }

    getRole(): Role {
        return this.role;
    }

    getImage():
        | string
        | null
        | undefined {
        return this.image;
    }

    getEmailVerified():
        | Date
        | null
        | undefined {
        return this.emailVerified;
    }

    getResetToken():
        | string
        | null
        | undefined {
        return this.resetToken;
    }

    getResetTokenExpires():
        | Date
        | null
        | undefined {
        return this.resetTokenExpires;
    }

    getVerifyToken():
        | string
        | null
        | undefined {
        return this.verifyToken;
    }

    getVerifyTokenExpires():
        | Date
        | null
        | undefined {
        return this.verifyTokenExpires;
    }

    getCreatedBy():
        | string
        | null
        | undefined {
        return this.createdBy;
    }

    getUpdatedBy():
        | string
        | null
        | undefined {
        return this.updatedBy;
    }

    getDeletedBy():
        | string
        | null
        | undefined {
        return this.deletedBy;
    }

    /* =====================================================
     MUTATIONS
    ===================================================== */

    updateName(
        name: string,
    ): void {
        this.name = name;
    }

    updateEmail(
        email: string,
    ): void {
        this.email = email;
    }

    updateImage(
        image?: string | null,
    ): void {
        this.image =
            image ?? null;
    }

    updateRole(
        role: Role,
    ): void {
        this.role = role;
    }

    setPassword(
        password: string,
    ): void {
        this.password =
            password;
    }

    /* =====================================================
     RESET TOKEN
    ===================================================== */

    setResetToken(
        token: string,
        expiresAt: Date,
    ): void {
        this.resetToken =
            token;

        this.resetTokenExpires =
            expiresAt;
    }

    clearResetToken(): void {
        this.resetToken =
            null;

        this.resetTokenExpires =
            null;
    }

    /* =====================================================
     VERIFY EMAIL
    ===================================================== */

    setVerifyToken(
        token: string,
        expiresAt: Date,
    ): void {
        this.verifyToken =
            token;

        this.verifyTokenExpires =
            expiresAt;
    }

    verifyEmail(): void {
        this.emailVerified =
            new Date();

        this.verifyToken =
            null;

        this.verifyTokenExpires =
            null;
    }

    /* =====================================================
     SOFT DELETE
    ===================================================== */

    softDelete(
        deletedBy?: string,
    ): void {
        this.deletedAt =
            new Date();

        this.deletedBy =
            deletedBy ??
            null;
    }

    restore(): void {
        this.deletedAt =
            null;

        this.deletedBy =
            null;
    }

    /* =====================================================
     JSON
    ===================================================== */

    toJSON() {
        return {
            id:
                this.getId(),

            name:
            this.name,

            email:
            this.email,

            password:
            this.password,

            image:
            this.image,

            role:
            this.role,

            emailVerified:
            this.emailVerified,

            resetToken:
            this.resetToken,

            resetTokenExpires:
            this.resetTokenExpires,

            verifyToken:
            this.verifyToken,

            verifyTokenExpires:
            this.verifyTokenExpires,

            createdAt:
                this.getCreatedAt(),

            updatedAt:
                this.getUpdatedAt(),

            deletedAt:
                this.getDeletedAt(),

            createdBy:
            this.createdBy,

            updatedBy:
            this.updatedBy,

            deletedBy:
            this.deletedBy,
        };
    }
}