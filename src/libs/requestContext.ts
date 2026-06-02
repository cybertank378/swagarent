//Files: src/libs/requestContext.ts

import { AsyncLocalStorage } from "async_hooks";

import type { Role } from "@/libs/enums";

export interface RequestUser {
    sub: string;
    email: string;
    role: Role;
}

interface RequestContextStore {
    user?: RequestUser | null;
}

const requestContext = new AsyncLocalStorage<RequestContextStore>();

export function runWithRequestContext<T>(store: RequestContextStore, callback: () => T): T {
    return requestContext.run(store, callback);
}

export function setCurrentUser(user: RequestUser | null) {
    const store = requestContext.getStore();

    if (!store) return;

    store.user = user;
}

export function getCurrentUser(): RequestUser | null | undefined {
    return requestContext.getStore()?.user;
}
