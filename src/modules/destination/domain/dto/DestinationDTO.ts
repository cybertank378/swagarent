//Files: src/modules/destination/domain/dto/DestinationDTO.ts

export interface DestinationResponseDTO {
    id: string;
    title: string;
    image: string;
    highlights: string[];
    sortOrder: number;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface CreateDestinationRequestDTO {
    title: string;
    image: string;
    highlights: string[];
    sortOrder?: number;
    isActive?: boolean;
}

export interface UpdateDestinationRequestDTO {
    id: string;
    title: string;
    image: string;
    highlights: string[];
    sortOrder?: number;
    isActive?: boolean;
}

export const DEFAULT_DESTINATIONS: ReadonlyArray<DestinationResponseDTO> = [
    {
        id: "default-paket-a",
        title: "Paket Tour A",
        image: "/assets/images/destinasi/borobudur.jpg",
        highlights: ["Borobudur Temple", "Lava Tour Merapi", "Prambanan Temple"],
        sortOrder: 0,
        isActive: true,
    },
    {
        id: "default-paket-b",
        title: "Paket Tour B",
        image: "/assets/images/destinasi/bali.jpg",
        highlights: ["Tanah Lot", "Uluwatu Temple", "Tegallalang Rice Terrace"],
        sortOrder: 1,
        isActive: true,
    },
    {
        id: "default-paket-c",
        title: "Paket Tour C",
        image: "/assets/images/destinasi/lombok.jpg",
        highlights: ["Gili Trawangan", "Mount Rinjani", "Senggigi Beach"],
        sortOrder: 2,
        isActive: true,
    },
];
