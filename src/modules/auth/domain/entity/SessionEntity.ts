//Files: src/modules/auth/domain/entity/SessionEntity.ts


import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

export interface SessionEntityProps
    extends BaseEntityProps {
    userId: string;
    expires: Date;
    sessionToken: string;
    accessToken: string;
    createdBy?: string | null;
    updatedBy?: string | null;
    deletedBy?: string | null;
}

export class SessionEntity extends BaseEntity {
    private userId: string;

    private expires: Date;

    private sessionToken: string;

    private accessToken: string;

    private createdBy?: string | null;

    private updatedBy?: string | null;

    private deletedBy?: string | null;

    constructor(
        props: SessionEntityProps
    ) {
        super(props);

        this.userId = props.userId;

        this.expires =
            props.expires;

        this.sessionToken =
            props.sessionToken;

        this.accessToken =
            props.accessToken;

        this.createdBy =
            props.createdBy ?? null;

        this.updatedBy =
            props.updatedBy ?? null;

        this.deletedBy =
            props.deletedBy ?? null;
    }

    getUserId(): string {
        return this.userId;
    }

    getExpires(): Date {
        return this.expires;
    }

    getSessionToken(): string {
        return this.sessionToken;
    }

    getAccessToken(): string {
        return this.accessToken;
    }

    isExpired(): boolean {
        return (
            new Date() > this.expires
        );
    }
}