// Files: src/security/rbacConfig.ts

import { type Permission, Permissions } from "@/security/Permissions";

export const APP_ROLES = ["ADMIN", "CUSTOMER"] as const;

export type AppRole = (typeof APP_ROLES)[number];

export const ADMIN_ONLY_DASHBOARD_PREFIXES = [
    "/dashboard/heroes",
    "/dashboard/vehicles",
    "/dashboard/destinations",
    "/dashboard/settings",
    "/dashboard/users",
    "/dashboard/roles",
    "/dashboard/menus",
    "/dashboard/audit-logs",
] as const;

const ADMIN_PERMISSIONS: readonly Permission[] = Object.values(Permissions);

const CUSTOMER_PERMISSIONS: readonly Permission[] = [
    Permissions.DASHBOARD_VIEW,
    Permissions.VEHICLE_READ,
    Permissions.DESTINATION_READ,
    Permissions.SETTINGS_READ,
    Permissions.BOOKING_READ_OWN,
    Permissions.BOOKING_CREATE,
    Permissions.DOCUMENT_READ_OWN,
    Permissions.DOCUMENT_UPLOAD_OWN,
];

export const ROLE_PERMISSIONS: Record<AppRole, readonly Permission[]> = {
    ADMIN: ADMIN_PERMISSIONS,
    CUSTOMER: CUSTOMER_PERMISSIONS,
};

export function isAppRole(role: string): role is AppRole {
    return role === "ADMIN" || role === "CUSTOMER";
}

export function hasPermission(role: string, permission: Permission): boolean {
    if (!isAppRole(role)) {
        return false;
    }

    return ROLE_PERMISSIONS[role].includes(permission);
}
