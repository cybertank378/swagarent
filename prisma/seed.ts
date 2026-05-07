import "dotenv/config";

import { PrismaClient } from "@/generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";


import { vehicleSeeder } from "./seeders/vehicle.seeder";

/* ============================================================
 PRISMA
 ============================================================ */

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
    adapter: new PrismaPg(pool),
});


async function main() {
    console.log("🌱 Seeding...");

    await vehicleSeeder(prisma);

    console.log("✅ Done");
}

main()
    .catch((e) => {
        console.error(e);

        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });