//Files: src/app/api/vehicle/term/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 CREATE TERM
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.createTerm(
        request,
    );
}

/* =========================================================
 UPDATE TERM
========================================================= */

export async function PUT(
    request: NextRequest,
): Promise<Response> {
    return controller.updateTerm(
        request,
    );
}

/* =========================================================
 DELETE TERM
========================================================= */

export async function DELETE(
    request: NextRequest,
): Promise<Response> {
    return controller.deleteTerm(
        request,
    );
}