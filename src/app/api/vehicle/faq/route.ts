//Files: src/app/api/vehicle/faq/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 CREATE FAQ
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.createFaq(
        request,
    );
}

/* =========================================================
 UPDATE FAQ
========================================================= */

export async function PUT(
    request: NextRequest,
): Promise<Response> {
    return controller.updateFaq(
        request,
    );
}

/* =========================================================
 DELETE FAQ
========================================================= */

export async function DELETE(
    request: NextRequest,
): Promise<Response> {
    return controller.deleteFaq(
        request,
    );
}