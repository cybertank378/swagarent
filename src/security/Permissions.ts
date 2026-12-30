// Files: src/security/Permissions.ts

export const Permissions = {
    DASHBOARD_VIEW: "dashboard:view",

    VEHICLE_READ: "vehicle:read",
    VEHICLE_CREATE: "vehicle:create",
    VEHICLE_UPDATE: "vehicle:update",
    VEHICLE_DELETE: "vehicle:delete",

    DESTINATION_READ: "destination:read",
    DESTINATION_MANAGE: "destination:manage",

    SETTINGS_READ: "settings:read",
    SETTINGS_MANAGE: "settings:manage",

    BOOKING_READ_ALL: "booking:read:all",
    BOOKING_READ_OWN: "booking:read:own",
    BOOKING_CREATE: "booking:create",
    BOOKING_UPDATE_STATUS: "booking:update:status",
    BOOKING_DELETE: "booking:delete",

    DOCUMENT_READ_ALL: "document:read:all",
    DOCUMENT_READ_OWN: "document:read:own",
    DOCUMENT_UPLOAD_OWN: "document:upload:own",

    USER_MANAGE: "user:manage",
} as const;

export type Permission = (typeof Permissions)[keyof typeof Permissions];
