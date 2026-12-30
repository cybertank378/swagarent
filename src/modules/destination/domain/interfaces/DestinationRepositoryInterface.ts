//Files: src/modules/destination/domain/interfaces/DestinationRepositoryInterface.ts

import type {
    CreateDestinationRequestDTO,
    DestinationResponseDTO,
    UpdateDestinationRequestDTO,
} from "@/modules/destination/domain/dto/DestinationDTO";

export interface DestinationRepositoryInterface {
    findAll(onlyActive?: boolean): Promise<DestinationResponseDTO[]>;
    findById(id: string): Promise<DestinationResponseDTO | null>;
    create(payload: CreateDestinationRequestDTO): Promise<DestinationResponseDTO>;
    update(payload: UpdateDestinationRequestDTO): Promise<DestinationResponseDTO>;
    delete(id: string): Promise<void>;
}
