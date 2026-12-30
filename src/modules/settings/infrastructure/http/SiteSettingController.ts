// Files: src/modules/settings/infrastructure/http/SiteSettingController.ts

import type { NextRequest } from "next/server";

import { handleZodError } from "@/core/errors/handleZodError";
import { HttpResultHandler } from "@/core/utils/HttpResultHandler";
import { sanitizePlainText } from "@/core/utils/sanitizeHtml";
import type { SiteSettingService } from "@/modules/settings/application/services/SiteSettingService";
import { UpdateSiteSettingSchema } from "@/modules/settings/infrastructure/validators/SiteSettingValidator";
import { logSecurityEvent } from "@/security/auditLogger";
import { requireAdmin } from "@/security/policyEngine";

export class SiteSettingController {
    constructor(private readonly service: SiteSettingService) {}

    async get(): Promise<Response> {
        const result = await this.service.get();
        return HttpResultHandler.handle(result);
    }

    async update(request: NextRequest): Promise<Response> {
        const auth = await requireAdmin(request);
        if (!auth.ok) return auth.response;

        try {
            const body = UpdateSiteSettingSchema.parse(await request.json());
            const sanitized = {
                companyName: sanitizePlainText(body.companyName),
                email: sanitizePlainText(body.email),
                phone: sanitizePlainText(body.phone),
                whatsapp: sanitizePlainText(body.whatsapp),
                address: sanitizePlainText(body.address),
                city: sanitizePlainText(body.city),
                province: sanitizePlainText(body.province),
                operatingHours: sanitizePlainText(body.operatingHours),
                siteUrl: sanitizePlainText(body.siteUrl),
                seoTitle: sanitizePlainText(body.seoTitle),
                seoTitleTemplate: sanitizePlainText(body.seoTitleTemplate),
                seoDescription: sanitizePlainText(body.seoDescription),
                seoKeywords: body.seoKeywords.map((kw) => sanitizePlainText(kw)).filter(Boolean),
                ogImage: sanitizePlainText(body.ogImage),
                twitterHandle: sanitizePlainText(body.twitterHandle),
                googleSiteVerification: sanitizePlainText(body.googleSiteVerification),
                googleAnalyticsId: sanitizePlainText(body.googleAnalyticsId).toUpperCase(),
                googleTagManagerId: sanitizePlainText(body.googleTagManagerId).toUpperCase(),
                robotsIndex: body.robotsIndex,
                robotsFollow: body.robotsFollow,
            };

            const result = await this.service.update(sanitized);
            if (result.isSuccess) {
                await logSecurityEvent({
                    userId: auth.user.sub,
                    action: "UPDATE_SETTINGS",
                    module: "settings",
                    entityId: "default",
                    newData: sanitized,
                    userAgent: request.headers.get("user-agent"),
                });
            }

            return HttpResultHandler.handle(result);
        } catch (error) {
            return handleZodError(error);
        }
    }
}
