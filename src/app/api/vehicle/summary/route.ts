// Files: src/app/api/vehicle/summary/route.ts

import { type NextRequest, NextResponse } from "next/server";

import { VehicleStatus } from "@/libs/enums";
import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import { requireAdmin } from "@/security/policyEngine";

export async function GET(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const repo = new VehicleRepository();
        const vehicles = await repo.findAll();

        const summary = {
            total: vehicles.length,
            active: vehicles.filter((v) => v.getIsActive()).length,
            featured: vehicles.filter((v) => v.getIsFeatured()).length,
            byStatus: {
                AVAILABLE: vehicles.filter((v) => v.getStatus() === VehicleStatus.AVAILABLE).length,
                RENTED: vehicles.filter((v) => v.getStatus() === VehicleStatus.RENTED).length,
                MAINTENANCE: vehicles.filter((v) => v.getStatus() === VehicleStatus.MAINTENANCE)
                    .length,
                INACTIVE: vehicles.filter((v) => v.getStatus() === VehicleStatus.INACTIVE).length,
            },
        };

        return NextResponse.json(summary);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Gagal memuat ringkasan armada";
        return NextResponse.json({ error: "SERVER_ERROR", message }, { status: 500 });
    }
}
