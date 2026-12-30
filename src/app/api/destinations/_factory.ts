// Files: src/app/api/destinations/_factory.ts

import { DestinationService } from "@/modules/destination/application/services/DestinationService";
import { DestinationController } from "@/modules/destination/infrastructure/http/DestinationController";
import { DestinationRepository } from "@/modules/destination/infrastructure/repo/DestinationRepository";

export function buildDestinationController(): DestinationController {
    const repository = new DestinationRepository();
    const service = new DestinationService(repository);
    return new DestinationController(service);
}
