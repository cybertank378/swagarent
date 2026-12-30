// Files: src/app/api/public/dashboard/route.ts

import { NextResponse } from "next/server";

import { buildPublicVehicleService } from "@/app/api/public/_factory";
import { VehicleStatus } from "@/libs/enums";
import { getDestinations } from "@/modules/destination/presentation/server/getDestinations";
import { getSiteSetting } from "@/modules/settings/presentation/server/getSiteSetting";

const vehicleService = buildPublicVehicleService();

export async function GET(): Promise<Response> {
    const [vehiclesResult, destinations, siteSetting] = await Promise.all([
        vehicleService.findAll(),
        getDestinations(),
        getSiteSetting(),
    ]);

    const vehicles = vehiclesResult.isSuccess ? (vehiclesResult.getValue() ?? []) : [];
    const activeVehicles = vehicles.filter((v) => v.isActive);
    const availableVehicles = activeVehicles.filter((v) => v.status === VehicleStatus.AVAILABLE);
    const featuredVehicles = activeVehicles.filter((v) => v.isFeatured);

    return NextResponse.json({
        stats: {
            totalVehicles: vehicles.length,
            activeVehicles: activeVehicles.length,
            availableVehicles: availableVehicles.length,
            featuredVehicles: featuredVehicles.length,
            totalDestinations: destinations.length,
        },
        featuredVehicles: featuredVehicles.slice(0, 6),
        destinations: destinations.slice(0, 6),
        siteSetting,
    });
}
