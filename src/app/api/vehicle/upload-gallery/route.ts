//Files: src/app/api/vehicle/upload-gallery/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 UPLOAD GALLERY
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.uploadGallery(
        request,
    );
}