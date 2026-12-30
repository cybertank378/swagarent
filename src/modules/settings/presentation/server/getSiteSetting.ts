//Files: src/modules/settings/presentation/server/getSiteSetting.ts

import {
    DEFAULT_SITE_SETTING,
    type SiteSettingDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";
import { SiteSettingRepository } from "@/modules/settings/infrastructure/repo/SiteSettingRepository";

export async function getSiteSetting(): Promise<SiteSettingDTO> {
    try {
        const repo = new SiteSettingRepository();
        const existing = await repo.get();
        return existing ?? DEFAULT_SITE_SETTING;
    } catch {
        return DEFAULT_SITE_SETTING;
    }
}
