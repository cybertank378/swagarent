# PROJECT_CONTEXT — Swagarent (`cybertank378/swagarent`)

## 1. Latar Belakang & Visi
Platform digital **Swagarent** adalah website rental mobil berbasis **Next.js App Router** yang sedang dikembangkan menjadi sistem *end-to-end* yang proporsional, menggabungkan:
- Katalog armada & profil layanan sewa mobil (halaman publik `/`, `/vehicle`, `/vehicle/[slug]`, `/destination`, `/contact`)
- **Manajemen Konten (CMS)** untuk mengelola armada, galeri, FAQ, syarat & ketentuan, destinasi wisata, serta pengaturan situs tanpa menyentuh database langsung
- **Cloud Media Storage** (migrasi dari `LocalStorageService.ts` ke Cloudflare R2 / S3 compatible storage dengan optimasi gambar WebP)
- **Sistem Pemesanan (Booking) & Transparansi Transaksi** (pencegahan *double booking*, kalkulasi tarif lepas kunci vs supir, dan status sewa)

## 2. Target Pengguna & RBAC (2 Peran Utama)
| Peran | Deskripsi | Ruang Lingkup |
| :--- | :--- | :--- |
| `ADMIN` | Administrator operasional & pemilik rental | Akses penuh CMS armada, destinasi, booking, verifikasi penyewa, pengaturan situs, & laporan |
| `CUSTOMER` | Penyewa kendaraan terdaftar | Melihat katalog, melakukan pemesanan, unggah dokumen verifikasi (KTP/SIM), & riwayat invoice |

## 3. Topologi Arsitektur (ADR-001 s/d ADR-006)
- **ADR-001 (Hexagonal / DDD Modular):** Setiap domain di `src/modules/` dipisahkan menjadi `domain/`, `application/`, `infrastructure/`, dan `presentation/` dengan `BaseEntity`, `BaseUseCase`, `BaseRepository`, dan `Result<T>`.
- **ADR-002 (Authentication):** Autentikasi kustom berbasis JWT + HTTP-only Cookie (`CookieService`, `JwtService`, `HashService`, `SessionEntity`) di modul `src/modules/auth/`.
- **ADR-003 (Hybrid Cloud Storage):** Abstraksi `StorageInterface` di `src/shared/storage/` dengan implementasi `R2StorageService` (Cloudflare R2 / S3) sebagai default produksi dan `LocalStorageService` khusus fallback development.
- **ADR-004 (Database & Caching):** Prisma ORM + Redis (`src/libs/redis.ts`, `CacheService.ts`) untuk caching katalog kendaraan.
- **ADR-005 (Code Quality):** Biome.js (`biome.json`) sebagai linter & formatter utama.
- **ADR-006 (UI Architecture):** Atomic Design di `src/sections/` (`atomic/`, `molecules/`, `organisms/`, `pages/`) dan komponen bersama di `src/shared/component/`.

## 4. Ringkasan API Route Handlers (`src/app/api/`)
- **Auth (`/api/auth/*`):** `login`, `register`, `logout`, `refresh-token`, `current-user`, `forgot-password`, `reset-password`, `verify-email`, `revoke-session`.
- **Vehicle (`/api/vehicle/*`):** CRUD kendaraan (`/`, `/[id]`, `/slug/[slug]`, `/featured`, `/status`), sub-entitas (`excluded`, `faq`, `gallery`, `term`), serta upload media (`upload-banner`, `upload-gallery`).
- **Rencana Endpoint Baru:** `/api/cms/*` (destinasi, konten landing, settings), `/api/booking/*` (reservasi & cek ketersediaan), `/api/files/*` (presigned URL / private docs).
