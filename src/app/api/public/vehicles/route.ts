// Files: src/app/api/public/vehicles/route.ts

import { type NextRequest, NextResponse } from "next/server";

import { buildPublicVehicleService } from "@/app/api/public/_factory";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";

const service = buildPublicVehicleService();

export async function GET(request: NextRequest): Promise<Response> {
    const featuredOnly = request.nextUrl.searchParams.get("featured") === "true";
    const result = await service.findAll();

    if (result.isFailure) {
        return HttpResultHandler.handle(result);
    }

    const list = (result.getValue() ?? []).filter((vehicle) => {
        if (!vehicle.isActive) return false;
        if (featuredOnly && !vehicle.isFeatured) return false;
        return true;
    });

    return NextResponse.json(list);
}
