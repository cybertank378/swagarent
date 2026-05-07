//Files: src/app/api/vehicle/excluded/route.ts
// src/app/api/vehicle/excluded/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 CREATE EXCLUDED
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.createExcluded(
        request,
    );
}

/* =========================================================
 UPDATE EXCLUDED
========================================================= */

export async function PUT(
    request: NextRequest,
): Promise<Response> {
    return controller.updateExcluded(
        request,
    );
}

/* =========================================================
 DELETE EXCLUDED
========================================================= */

export async function DELETE(
    request: NextRequest,
): Promise<Response> {
    return controller.deleteExcluded(
        request,
    );
}