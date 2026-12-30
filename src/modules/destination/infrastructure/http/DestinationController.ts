// Files: src/modules/destination/infrastructure/http/DestinationController.ts

import type { NextRequest } from "next/server";

import { Result } from "@/core/base/Result";
import { AppError } from "@/core/errors/AppError";
import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import { sanitizePlainText, sanitizeSafeUrl } from "@/core/utils/sanitizeHtml";
import type { DestinationService } from "@/modules/destination/application/services/DestinationService";
import {
    CreateDestinationSchema,
    UpdateDestinationSchema,
} from "@/modules/destination/infrastructure/validators/DestinationValidator";
import { requireAdmin } from "@/security/policyEngine";

export class DestinationController {
    constructor(private readonly service: DestinationService) {}

    async findAll(request: NextRequest): Promise<Response> {
        const onlyActive = request.nextUrl.searchParams.get("active") === "true";
        const result = await this.service.findAll(onlyActive);
        return HttpResultHandler.handle(result);
    }

    async findById(params: Promise<{ id: string }>): Promise<Response> {
        const { id } = await params;
        const listResult = await this.service.findAll(false);

        if (listResult.isFailure) {
            return HttpResultHandler.handle(listResult);
        }

        const found = (listResult.getValue() ?? []).find((item) => item.id === id);
        if (!found) {
            return HttpResultHandler.handle(
                Result.fail(new AppError("Destinasi tidak ditemukan", 404, "DESTINATION_NOT_FOUND"))
            );
        }

        return HttpResultHandler.handle(Result.ok(found));
    }

    async create(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const body = CreateDestinationSchema.parse(await request.json());
            const result = await this.service.create({
                ...body,
                title: sanitizePlainText(body.title),
                image: sanitizeSafeUrl(body.image),
                highlights: body.highlights
                    .map(sanitizePlainText)
                    .filter((item) => item.length > 0),
            });
            return HttpResultHandler.handle(result, 201);
        } catch (error) {
            return handleZodError(error);
        }
    }

    async update(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const { id } = await params;
            const raw = (await request.json()) as Record<string, unknown>;
            const body = UpdateDestinationSchema.parse({ ...raw, id });

            const result = await this.service.update({
                ...body,
                title: sanitizePlainText(body.title),
                image: sanitizeSafeUrl(body.image),
                highlights: body.highlights
                    .map(sanitizePlainText)
                    .filter((item) => item.length > 0),
            });
            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }

    async delete(request: NextRequest, params: Promise<{ id: string }>): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        const { id } = await params;
        const result = await this.service.delete(id);
        return HttpResultHandler.handle(result);
    }
}
