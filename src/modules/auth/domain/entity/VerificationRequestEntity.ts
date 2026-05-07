//Files: src/modules/auth/domain/entity/VerificationRequestEntity.ts
import { BaseEntity } from "@/core/base/BaseEntity";

import { BaseEntityProps } from "@/core/base/BaseEntityProps";

export interface VerificationRequestEntityProps
    extends BaseEntityProps {
    identifier: string;
    token: string;
    expires: Date;
}

export class VerificationRequestEntity extends BaseEntity {
    private identifier: string;

    private token: string;

    private expires: Date;

    constructor(
        props: VerificationRequestEntityProps
    ) {
        super(props);

        this.identifier =
            props.identifier;

        this.token =
            props.token;

        this.expires =
            props.expires;
    }

    getIdentifier(): string {
        return this.identifier;
    }

    getToken(): string {
        return this.token;
    }

    getExpires(): Date {
        return this.expires;
    }
}