//Files: src/modules/destination/presentation/server/getDestinations.ts

import {
    DEFAULT_DESTINATIONS,
    type DestinationResponseDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";
import { DestinationRepository } from "@/modules/destination/infrastructure/repo/DestinationRepository";

export async function getDestinations(): Promise<ReadonlyArray<DestinationResponseDTO>> {
    try {
        const repo = new DestinationRepository();
        const rows = await repo.findAll(true);

        if (rows.length === 0) {
            return DEFAULT_DESTINATIONS;
        }

        return rows;
    } catch {
        return DEFAULT_DESTINATIONS;
    }
}
