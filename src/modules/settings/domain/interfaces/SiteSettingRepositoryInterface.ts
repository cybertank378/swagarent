//Files: src/modules/settings/domain/interfaces/SiteSettingRepositoryInterface.ts

import type {
    SiteSettingDTO,
    UpdateSiteSettingRequestDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";

export interface SiteSettingRepositoryInterface {
    get(): Promise<SiteSettingDTO | null>;
    upsert(payload: UpdateSiteSettingRequestDTO): Promise<SiteSettingDTO>;
}
