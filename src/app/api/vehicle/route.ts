// src/app/api/vehicle/route.ts

import { NextRequest }
    from "next/server";

import { buildVehicleController }
    from "@/app/api/vehicle/_factory";

const controller =
    buildVehicleController();

/* =========================================================
 GET ALL
========================================================= */

export async function GET():
    Promise<Response> {
    return controller.findAll();
}

/* =========================================================
 CREATE
========================================================= */

export async function POST(
    request: NextRequest,
): Promise<Response> {
    return controller.createVehicle(
        request,
    );
}