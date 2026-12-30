// Files: src/app/api/files/_factory.ts

import { FilesController } from "@/modules/profile/infrastructure/http/FilesController";
import { ProfileRepository } from "@/modules/profile/infrastructure/repo/ProfileRepository";

export function buildFilesController(): FilesController {
    const profileRepo = new ProfileRepository();
    return new FilesController(profileRepo);
}
