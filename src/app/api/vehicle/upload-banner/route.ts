//Files: src/app/api/vehicle/upload-banner/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";

const controller = buildVehicleController();

/* =========================================================
 UPLOAD BANNER
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    return controller.uploadBanner(request);
}
