// Files: src/app/api/settings/_factory.ts

import { SiteSettingService } from "@/modules/settings/application/services/SiteSettingService";
import { SiteSettingController } from "@/modules/settings/infrastructure/http/SiteSettingController";
import { SiteSettingRepository } from "@/modules/settings/infrastructure/repo/SiteSettingRepository";

export function buildSiteSettingController(): SiteSettingController {
    const repository = new SiteSettingRepository();
    const service = new SiteSettingService(repository);
    return new SiteSettingController(service);
}
