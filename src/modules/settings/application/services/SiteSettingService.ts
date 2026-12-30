//Files: src/modules/settings/application/services/SiteSettingService.ts

import { Result } from "@/core/base/Result";
import { AppError } from "@/core/errors/AppError";
import {
    DEFAULT_SITE_SETTING,
    type SiteSettingDTO,
    type UpdateSiteSettingRequestDTO,
} from "@/modules/settings/domain/dto/SiteSettingDTO";
import type { SiteSettingRepositoryInterface } from "@/modules/settings/domain/interfaces/SiteSettingRepositoryInterface";

export class SiteSettingService {
    constructor(private readonly repo: SiteSettingRepositoryInterface) {}

    async get(): Promise<Result<SiteSettingDTO>> {
        try {
            const existing = await this.repo.get();
            return Result.ok(existing ?? DEFAULT_SITE_SETTING);
        } catch {
            return Result.ok(DEFAULT_SITE_SETTING);
        }
    }

    async update(payload: UpdateSiteSettingRequestDTO): Promise<Result<SiteSettingDTO>> {
        try {
            const updated = await this.repo.upsert(payload);
            return Result.ok(updated);
        } catch (error) {
            return Result.fail(
                error instanceof AppError
                    ? error
                    : new AppError("Gagal menyimpan pengaturan situs", 500, "SETTING_UPDATE_ERROR")
            );
        }
    }
}
