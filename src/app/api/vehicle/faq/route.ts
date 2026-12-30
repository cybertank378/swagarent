//Files: src/app/api/vehicle/faq/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 CREATE FAQ
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.createFaq(request);
}

/* =========================================================
 UPDATE FAQ
========================================================= */

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.updateFaq(request);
}

/* =========================================================
 DELETE FAQ
========================================================= */

export async function DELETE(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.deleteFaq(request);
}
