//Files: src/app/api/vehicle/featured/route.ts
import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 UPDATE FEATURED
========================================================= */

export async function PATCH(
    request: NextRequest,
): Promise<Response> {
    return controller.updateFeatured(
        request,
    );
}