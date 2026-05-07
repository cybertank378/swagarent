//Files: src/app/api/vehicle/status/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 UPDATE STATUS
========================================================= */

export async function PATCH(
    request: NextRequest,
): Promise<Response> {
    return controller.updateStatus(
        request,
    );
}