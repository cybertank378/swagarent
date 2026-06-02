//Files: src/core/base/BaseService.ts

import { Logger } from "@/core/logger/Logger";
import prisma from "@/libs/prisma";

export abstract class BaseService {
    protected async execute<T>(work: () => Promise<T>): Promise<T> {
        try {
            return await prisma.$transaction(async () => {
                return work();
            });
        } catch (error) {
            Logger.error("Service execution failed", error);
            throw error;
        }
    }
}
