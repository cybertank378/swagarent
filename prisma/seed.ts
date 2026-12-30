// Files: prisma/seed.ts

import { logError, logInfo, logSuccess } from "./seed/lib/logger";
import { disconnectSeedPrisma, prisma } from "./seed/lib/prisma";
import { seedAdminAccount } from "./seed/seeders/admin.seed";
import { seedDestinations } from "./seed/seeders/destination.seed";
import { seedHeroes } from "./seed/seeders/hero.seed";
import { seedMenus } from "./seed/seeders/menu.seed";
import { seedSiteSettings } from "./seed/seeders/settings.seed";
import { seedVehicles } from "./seed/seeders/vehicle.seed";

async function main(): Promise<void> {
    logInfo("Starting idempotent database seed...");

    await seedAdminAccount(prisma);
    await seedMenus(prisma);
    await seedHeroes(prisma);
    await seedVehicles(prisma);
    await seedDestinations(prisma);
    await seedSiteSettings(prisma);

    logSuccess("All seeders completed.");
}

main()
    .catch((error: unknown) => {
        logError("Seeding failed", error);
        process.exit(1);
    })
    .finally(async () => {
        await disconnectSeedPrisma();
    });
