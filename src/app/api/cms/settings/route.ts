//Files: src/app/api/cms/settings/route.ts

import type { NextRequest } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import { requireAdmin } from "@/modules/auth/infrastructure/http/authGuard";
import { SiteSettingService } from "@/modules/settings/application/services/SiteSettingService";
import { SiteSettingRepository } from "@/modules/settings/infrastructure/repo/SiteSettingRepository";
import { UpdateSiteSettingSchema } from "@/modules/settings/infrastructure/validators/SiteSettingValidator";

const service = new SiteSettingService(new SiteSettingRepository());

export async function GET(): Promise<Response> {
    const result = await service.get();
    return HttpResultHandler.handle(result);
}

export async function PUT(request: NextRequest): Promise<Response> {
    const auth = await requireAdmin(request);
    if (!auth.ok) return auth.response;

    try {
        const body = UpdateSiteSettingSchema.parse(await request.json());
        const result = await service.update(body);
        return HttpResultHandler.handle(result);
    } catch (error) {
        return handleZodError(error);
    }
}
