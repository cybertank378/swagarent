// Files: src/modules/hero/domain/dto/HeroDTO.ts

export interface HeroResponseDTO {
    id: string;
    title: string;
    subtitle: string;
    imageFront: string;
    imageBack: string;
    ctaLabel: string;
    ctaUrl: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateHeroRequestDTO {
    title: string;
    subtitle: string;
    imageFront: string;
    imageBack?: string;
    ctaLabel: string;
    ctaUrl: string;
}

export interface UpdateHeroRequestDTO {
    title?: string;
    subtitle?: string;
    imageFront?: string;
    imageBack?: string;
    ctaLabel?: string;
    ctaUrl?: string;
}

export const DEFAULT_HERO_SLIDES: ReadonlyArray<HeroResponseDTO> = [
    {
        id: "default-1",
        title: "Armada Keluarga Premium untuk Setiap Rute.",
        subtitle:
            "Kabin lapang, suspensi nyaman, dan inspeksi berkala resmi. Tersedia lepas kunci maupun dengan supir profesional.",
        imageFront: "/assets/images/background/bg-car-hero2.webp",
        imageBack: "Mulai Rp 600rb / hari",
        ctaLabel: "Lihat Armada MPV",
        ctaUrl: "/vehicle",
        createdAt: "",
        updatedAt: "",
    },
    {
        id: "default-2",
        title: "Mobilitas Bisnis & Antar-Jemput Bandara CGK.",
        subtitle:
            "Tepat waktu 24 jam dengan layanan profesional. Invoice resmi siap untuk kebutuhan operasional perusahaan Anda.",
        imageFront: "/assets/images/background/bg-services.webp",
        imageBack: "Mulai Rp 1 Jt / hari",
        ctaLabel: "Jelajahi Unit Executive",
        ctaUrl: "/vehicle",
        createdAt: "",
        updatedAt: "",
    },
    {
        id: "default-3",
        title: "Paket Wisata & City Tour Tanpa Ribet.",
        subtitle:
            "Nikmati akhir pekan ke Bandung, Anyer, atau Puncak dengan harga transparan dan rekomendasi rute terbaik dari tim kami.",
        imageFront: "/assets/images/headers/paket-wisata.webp",
        imageBack: "Paket Wisata & City Tour",
        ctaLabel: "Lihat Destinasi Wisata",
        ctaUrl: "/destination",
        createdAt: "",
        updatedAt: "",
    },
];
