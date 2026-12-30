// Files: prisma/seed/lib/prisma.ts

import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "@/generated/prisma";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is not defined for Prisma seeding");
}

const pool = new Pool({
    connectionString,
});

export const prisma = new PrismaClient({
    adapter: new PrismaPg(pool),
});

export async function disconnectSeedPrisma(): Promise<void> {
    await prisma.$disconnect();
    await pool.end();
}
