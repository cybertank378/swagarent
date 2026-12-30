//Files: src/libs/prisma.ts
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma";
import { getCurrentUser } from "@/libs/requestContext";

/* =========================================================
 DATABASE
 ========================================================= */

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
});

const basePrisma = new PrismaClient({
    adapter,

    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
});

/* =========================================================
 TYPES
 ========================================================= */

type Args = Record<string, unknown>;

type Where = Record<string, unknown>;

/* =========================================================
 UTILS
 ========================================================= */

function ensureWhere(args: Args): Where {
    if (!args.where || typeof args.where !== "object") {
        args.where = {};
    }

    return args.where as Where;
}

function ensureData(args: Args): Record<string, unknown> {
    if (!args.data || typeof args.data !== "object") {
        args.data = {};
    }

    return args.data as Record<string, unknown>;
}

/* =========================================================
 SOFT DELETE
 ========================================================= */

const SOFT_DELETE_MODELS = new Set([
    "User",
    "TourDestination",
    "SiteSetting",
    "Booking",
    "Payment",
]);

function applySoftDelete(model: string | undefined, args: Args) {
    if (!model || !SOFT_DELETE_MODELS.has(model)) {
        return;
    }

    const where = ensureWhere(args);

    if (!("deletedAt" in where)) {
        where.deletedAt = null;
    }
}

/* =========================================================
 AUDIT
 ========================================================= */

function injectAudit(action: "create" | "update", args: Args) {
    const user = getCurrentUser();

    const userId = user?.sub ?? null;

    const data = ensureData(args);

    if (action === "create" && "createdBy" in data) {
        data.createdBy = userId;
    }

    if (action === "update" && "updatedBy" in data) {
        data.updatedBy = userId;
    }
}

/* =========================================================
 EXTENDED CLIENT
 ========================================================= */

const prismaExtended = basePrisma.$extends({
    query: {
        $allModels: {
            async findMany({ model, args, query }) {
                applySoftDelete(model, args as Args);

                return query(args);
            },

            async findFirst({ model, args, query }) {
                applySoftDelete(model, args as Args);

                return query(args);
            },

            async findUnique({ args, query }) {
                return query(args);
            },

            async create({ args, query }) {
                injectAudit("create", args as Args);

                return query(args);
            },

            async update({ args, query }) {
                injectAudit("update", args as Args);

                return query(args);
            },

            async delete({ model, args }) {
                const user = getCurrentUser();

                const userId = user?.sub ?? null;

                return basePrisma.$transaction(async (tx) => {
                    const key = model.charAt(0).toLowerCase() + model.slice(1);

                    if (!SOFT_DELETE_MODELS.has(model)) {
                        const delegate = (tx as Record<string, unknown>)[key] as {
                            delete: (args: Args) => Promise<unknown>;
                        };
                        return delegate.delete(args as Args);
                    }

                    const delegate = (tx as Record<string, unknown>)[key] as {
                        update: (args: Args) => Promise<unknown>;
                    };

                    return delegate.update({
                        ...(args as object),

                        data: {
                            deletedAt: new Date(),

                            deletedBy: userId,
                        },
                    });
                });
            },
        },
    },
});

/* =========================================================
 GLOBAL SINGLETON
 ========================================================= */

type ExtendedPrismaClient = typeof prismaExtended;

const globalForPrisma = globalThis as {
    prisma?: ExtendedPrismaClient;
};

export const prisma = globalForPrisma.prisma ?? prismaExtended;

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

export default prisma;
