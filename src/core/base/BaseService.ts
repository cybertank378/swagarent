import { Logger } from "@/core/logger/Logger";

export abstract class BaseService {
    protected async execute<T>(work: () => Promise<T>): Promise<T> {
        try {
            return await work();
        } catch (error) {
            Logger.error("Service execution failed", error);

            throw error;
        }
    }
}
