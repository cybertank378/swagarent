//Files: src/app/api/vehicle/featured/route.ts
import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 UPDATE FEATURED
========================================================= */

export async function PATCH(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.updateFeatured(request);
}
