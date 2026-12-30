// Files: src/app/api/vehicle/[id]/restore/route.ts

import { type NextRequest, NextResponse } from "next/server";

import { VehicleRepository } from "@/modules/vehicle/infrastructure/repo/VehicleRepository";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

interface RouteContext {
    params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, { params }: RouteContext): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const { id } = await params;

        const vehicleRepo = new VehicleRepository();
        const restored = await vehicleRepo.restore(id);

        await logSecurityEvent({
            userId: auth.user.sub,
            action: "RESTORE_VEHICLE",
            module: "vehicle",
            entityId: id,
            newData: { isActive: true, status: "AVAILABLE" },
            userAgent: request.headers.get("user-agent"),
        });

        return NextResponse.json({
            id: restored.id,
            isActive: restored.isActive,
            status: restored.status,
            message: "Kendaraan berhasil dipulihkan",
        });
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Gagal memulihkan kendaraan";
        return NextResponse.json({ error: "RESTORE_ERROR", message }, { status: 400 });
    }
}
