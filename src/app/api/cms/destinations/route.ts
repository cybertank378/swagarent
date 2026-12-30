//Files: src/app/api/cms/destinations/route.ts

import type { NextRequest } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";
import { DestinationService } from "@/modules/destination/application/services/DestinationService";
import { DestinationRepository } from "@/modules/destination/infrastructure/repo/DestinationRepository";
import {
    CreateDestinationSchema,
    DeleteDestinationSchema,
    UpdateDestinationSchema,
} from "@/modules/destination/infrastructure/validators/DestinationValidator";

const service = new DestinationService(new DestinationRepository());

export async function GET(request: NextRequest): Promise<Response> {
    const onlyActive = request.nextUrl.searchParams.get("active") === "true";
    const result = await service.findAll(onlyActive);
    return HttpResultHandler.handle(result);
}

export async function POST(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const body = CreateDestinationSchema.parse(await request.json());
        const result = await service.create(body);
        return HttpResultHandler.handle(result, 201);
    } catch (error) {
        return handleZodError(error);
    }
}

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const body = UpdateDestinationSchema.parse(await request.json());
        const result = await service.update(body);
        return HttpResultHandler.handle(result);
    } catch (error) {
        return handleZodError(error);
    }
}

export async function DELETE(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const body = DeleteDestinationSchema.parse(await request.json());
        const result = await service.delete(body.id);
        return HttpResultHandler.handle(result);
    } catch (error) {
        return handleZodError(error);
    }
}
