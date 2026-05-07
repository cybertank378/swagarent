//Files: src/app/api/vehicle/gallery/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 CREATE GALLERY
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.createGallery(
        request,
    );
}

/* =========================================================
 DELETE GALLERY
========================================================= */

export async function DELETE(
    request: NextRequest,
): Promise<Response> {
    return controller.deleteGallery(
        request,
    );
}