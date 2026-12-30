//Files: src/core/logger/Logger.ts
import { serverLog } from "@/libs/serverLogger";

export class Logger {
    static info(message: string, data?: unknown) {
        console.log("[INFO]", message, data ?? "");
    }

    static error(message: string, error?: unknown) {
        console.error("[ERROR]", message, error ?? "");
    }

    static warn(message: string, data?: unknown) {
        console.warn("[WARN]", message, data ?? "");
    }
}

export function auditLog(
    type: "ALLOW" | "DENY",
    data: {
        role?: string;
        path: string;
        method: string;
    }
) {
    if (process.env.NODE_ENV !== "production") {
        serverLog(`[AUDIT][${type}]`, JSON.stringify(data));
    }
}
