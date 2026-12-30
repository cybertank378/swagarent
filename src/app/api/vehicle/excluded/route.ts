//Files: src/app/api/vehicle/excluded/route.ts
// src/app/api/vehicle/excluded/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 CREATE EXCLUDED
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.createExcluded(request);
}

/* =========================================================
 UPDATE EXCLUDED
========================================================= */

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.updateExcluded(request);
}

/* =========================================================
 DELETE EXCLUDED
========================================================= */

export async function DELETE(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.deleteExcluded(request);
}
