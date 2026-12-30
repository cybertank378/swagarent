//Files: src/app/api/vehicle/term/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 CREATE TERM
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.createTerm(request);
}

/* =========================================================
 UPDATE TERM
========================================================= */

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.updateTerm(request);
}

/* =========================================================
 DELETE TERM
========================================================= */

export async function DELETE(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.deleteTerm(request);
}
