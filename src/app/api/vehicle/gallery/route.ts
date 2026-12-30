//Files: src/app/api/vehicle/gallery/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 CREATE GALLERY
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.createGallery(request);
}

/* =========================================================
 DELETE GALLERY
========================================================= */

export async function DELETE(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.deleteGallery(request);
}
