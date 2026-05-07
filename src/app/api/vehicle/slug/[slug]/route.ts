//Files: src/app/api/vehicle/slug/[slug]/route.ts

import { NextRequest }
    from "next/server";


import { buildVehicleController }
    from "@/app/api/vehicle/_factory";
import {RouteParamHelper} from "@/core/utils/RouteParamHelper";

const controller =
    buildVehicleController();

/* =========================================================
 GET BY SLUG
========================================================= */

export async function GET(
    _request: NextRequest,

    {
        params,
    }: {
        params: Promise<{
            slug: string;
        }>;
    },
): Promise<Response> {
    const slug =
        await RouteParamHelper.param(
            params,
            "slug",
        );

    const request =
        new NextRequest(
            new URL(
                `http://localhost/api/vehicle?slug=${slug}`,
            ),
        );

    return controller.findBySlug(
        request,
    );
}