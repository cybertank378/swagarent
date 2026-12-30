//Files: src/libs/enums.ts
export {
    FuelType,
    RentalStatus,
    TransmissionType,
    VehicleStatus,
    VehicleType,
} from "@/generated/prisma";

export const Role = {
    ADMIN: "ADMIN",
    CUSTOMER: "CUSTOMER",
} as const;

export type Role = (typeof Role)[keyof typeof Role];
