// src/app/api/vehicle/[id]/route.ts

import { NextRequest } from "next/server";

import { buildVehicleController } from "@/app/api/vehicle/_factory";
import { RouteParamHelper } from "@/core/utils/RouteParamHelper";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";
import { logSecurityEvent } from "@/security/auditLogger";

const controller = buildVehicleController();

/* =========================================================
 GET BY ID
========================================================= */

export async function GET(
    _request: NextRequest,

    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
): Promise<Response> {
    const id = await RouteParamHelper.id(params);

    const request = new NextRequest(new URL(`http://localhost/api/vehicle?id=${id}`));

    return controller.findById(request);
}

/* =========================================================
 UPDATE
========================================================= */

export async function PUT(
    request: NextRequest,

    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const id = await RouteParamHelper.id(params);

    const body = await request.json();

    const nextRequest = new NextRequest(request.url, {
        method: "PUT",

        body: JSON.stringify({
            ...body,
            id,
        }),
    });

    return controller.updateVehicle(nextRequest);
}

/* =========================================================
 DELETE
========================================================= */

export async function DELETE(
    request: NextRequest,

    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    }
): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    const id = await RouteParamHelper.id(params);

    const nextRequest = new NextRequest("http://localhost/api/vehicle", {
        method: "DELETE",

        body: JSON.stringify({
            id,
        }),
    });

    const response = await controller.deleteVehicle(nextRequest);

    if (response.ok) {
        await logSecurityEvent({
            userId: auth.user.sub,
            action: "DELETE_VEHICLE",
            module: "vehicle",
            entityId: id,
            userAgent: request.headers.get("user-agent"),
        });
    }

    return response;
}
