// src/app/api/vehicle/route.ts

import type { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";

const controller = buildVehicleController();

/* =========================================================
 GET ALL
========================================================= */

export async function GET(): Promise<Response> {
    return controller.findAll();
}

/* =========================================================
 CREATE
========================================================= */

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    return controller.createVehicle(request);
}
