# System Architecture (`ARCHITECTURE.md`)

## 1. Gambaran Umum Arsitektur
Platform **Swagarent** (`cybertank378/swagarent`) mengadopsi **Hexagonal Architecture / DDD Modular (Ports & Adapters)** yang diorganisasi per domain bisnis di dalam `src/modules/` (Next.js 16.5.3, React 19.3.1, Prisma 7.8.0, TypeScript 5, Tailwind CSS 4).

```text
[Browser / Client]
       │
       ▼
[Reverse Proxy / Edge] (Cloudflare / Traefik / Nginx)
       │
       ▼
[Next.js App Router]
  - src/app/(public)/*          (Landing, Vehicle, Destination, Contact)
  - src/app/(auth)/*            (Login, Register, Forgot/Reset Password)
  - src/app/(admin)/admin/*     (CMS Armada, Destinasi, Booking, Settings)
  - src/app/(customer)/dashboard/* (Riwayat Sewa & Profil Customer)
  - src/sections/*              (Atomic Design UI)
       │
       ├──▶ [REST API Route Handlers (/api/*)]
       │      - _factory.ts (DI Composition)
       │      - Infrastructure Controllers
       ▼
[Application Layer (UseCases & Services)]
       │
       ▼
[Domain Layer (Entities, Value Objects, DTOs, Ports, Mappers, Builders)]
       │
       ▼
[Infrastructure Layer (Prisma Repos, R2/Local Storage,
 JWT/Cookie Auth, Redis Cache, Zod Validators)]
       │
       ├──▶ [PostgreSQL / MariaDB]
       ├──▶ [Redis Cache]
       └──▶ [Cloudflare R2 / S3] (fallback: LocalStorageService)
```

## 2. Lapisan Hexagonal per Modul (`src/modules/<module>/`)
1. **`domain/`** — Entities, Value Objects, DTOs, Interfaces (Ports), Mappers, Builders. **Bebas dependensi framework** (tidak boleh mengimpor `next/*` atau Prisma).
2. **`application/`** — Use Cases (`extends BaseUseCase`) dan Application Services yang mengorkestrasi alur bisnis.
3. **`infrastructure/`** — Implementasi konkret: Prisma Repositories, HTTP Controllers, Zod Validators, Storage Adapters (`R2StorageService` / `LocalStorageService`).
4. **`presentation/`** — Server-side fetchers (`presentation/server/*`) dan client hooks (`use*Api.ts`) yang menghubungkan UI dengan lapisan aplikasi.

## 3. Peta Modul Domain (`src/modules/`)

| Kategori | Modul | Status & Catatan Arsitektur |
| :--- | :--- | :--- |
| **Core & Security** | `auth` | Aktif. JWT + HTTP-only Cookie (`CookieService`, `JwtService`, `HashService`), `SessionEntity`, `CustomerProfileEntity`. |
| **Katalog Armada** | `vehicle` | Aktif. CRUD kendaraan, galeri, FAQ, syarat & ketentuan (`term`), `excluded`, banner & upload media. |
| **Storage Media** | `src/shared/storage` | Perlu upgrade. Saat ini menggunakan `LocalStorageService.ts`; target migrasi ke `R2StorageService.ts` via `StorageInterface`. |
| **Manajemen Konten (CMS)** | `destination`, `settings` | Target baru. Memigrasikan data statis dari `src/sections/destination/` dan `src/libs/company/company.config.ts` ke database. |
| **Transaksi** | `booking` | Target baru. Pengecekan bentrok jadwal (*date overlap*), kalkulasi tarif otomatis di server, dan status sewa. |

## 4. Core Utilities & Dependency Injection (`src/core/` & `src/libs/`)
- `src/app/api/<module>/_factory.ts` menyusun dependensi antar repository, storage, dan use case.
- `src/core/base/` menyediakan `BaseEntity`, `BaseRepository`, `BaseService`, `BaseUseCase`, `BaseValueObject`, dan pola `Result<T>`.
- `src/libs/redis.ts` dan `src/core/cache/` menyediakan abstraksi caching katalog kendaraan.
- `src/libs/seo/` menyediakan konfigurasi SEO dan JSON-LD (`autoRentalSchema`, `localBusinessSchema`, `websiteSchema`).
