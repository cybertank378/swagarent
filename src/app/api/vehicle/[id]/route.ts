// src/app/api/vehicle/[id]/route.ts

import { NextRequest }
    from "next/server";


import { buildVehicleController }
    from "@/app/api/vehicle/_factory";
import {RouteParamHelper} from "@/core/utils/RouteParamHelper";

const controller =
    buildVehicleController();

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
    },
): Promise<Response> {
    const id =
        await RouteParamHelper.id(
            params,
        );

    const request =
        new NextRequest(
            new URL(
                `http://localhost/api/vehicle?id=${id}`,
            ),
        );

    return controller.findById(
        request,
    );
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
    },
): Promise<Response> {
    const id =
        await RouteParamHelper.id(
            params,
        );

    const body =
        await request.json();

    const nextRequest =
        new NextRequest(
            request.url,
            {
                method: "PUT",

                body: JSON.stringify(
                    {
                        ...body,
                        id,
                    },
                ),
            },
        );

    return controller.updateVehicle(
        nextRequest,
    );
}

/* =========================================================
 DELETE
========================================================= */

export async function DELETE(
    _request: NextRequest,

    {
        params,
    }: {
        params: Promise<{
            id: string;
        }>;
    },
): Promise<Response> {
    const id =
        await RouteParamHelper.id(
            params,
        );

    const request =
        new NextRequest(
            "http://localhost/api/vehicle",
            {
                method:
                    "DELETE",

                body: JSON.stringify(
                    {
                        id,
                    },
                ),
            },
        );

    return controller.deleteVehicle(
        request,
    );
}