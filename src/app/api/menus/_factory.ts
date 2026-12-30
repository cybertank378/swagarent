// Files: src/app/api/menus/_factory.ts

import { MenuService } from "@/modules/menu/application/services/MenuService";
import { MenuController } from "@/modules/menu/infrastructure/http/MenuController";
import { MenuRepository } from "@/modules/menu/infrastructure/repo/MenuRepository";

export function buildMenuController(): MenuController {
    const repo = new MenuRepository();
    const service = new MenuService(repo);
    return new MenuController(service);
}
