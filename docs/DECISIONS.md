# Architecture Decision Records (`DECISIONS.md`)

## ADR-001: Hexagonal Architecture / DDD Modular pada Next.js App Router
- **Status:** Accepted
- **Konteks:** Aplikasi Swagarent menggabungkan halaman publik, autentikasi, manajemen armada, CMS, dan sistem booking dalam satu repositori.
- **Keputusan:** Memisahkan kode per domain di `src/modules/<domain>/{domain,application,infrastructure,presentation}` dengan `BaseEntity`, `BaseUseCase`, dan `Result<T>`.

## ADR-002: Autentikasi Kustom Berbasis JWT & HTTP-only Cookie
- **Status:** Accepted
- **Konteks:** Membutuhkan kontrol penuh atas sesi, refresh token, verifikasi email, dan reset password.
- **Keputusan:** Menggunakan `JwtService`, `CookieService`, dan `HashService` di `src/modules/auth/` dengan cookie `HttpOnly; SameSite=Lax; Secure` (saat produksi).

## ADR-003: Abstraksi Penyimpanan Media Hibrida (Cloudflare R2 / S3 / Local)
- **Status:** Accepted
- **Konteks:** Saat ini repositori masih memakai `LocalStorageService.ts` yang tidak ideal untuk produksi multi-container atau serverless.
- **Keputusan:** Menggunakan `StorageInterface` dengan factory yang memilih `R2StorageService` (`STORAGE_DRIVER=r2`) untuk produksi dan `LocalStorageService` (`STORAGE_DRIVER=local`) untuk development lokal.

## ADR-004: Biome.js sebagai Linter & Formatter Utama
- **Status:** Accepted
- **Konteks:** Menjaga konsistensi kode TypeScript secara cepat dengan satu tool tunggal.
- **Keputusan:** Menggunakan `biome.json` dan memastikan `npx biome check src` lulus di setiap perubahan.

## ADR-005: Atomic Design di `src/sections/` & Shared Primitives
- **Status:** Accepted
- **Konteks:** Komponen UI terorganisasi per halaman (`landing`, `vehicle`, `destination`, `contact`).
- **Keputusan:** Komponen bersama lintas fitur dipusatkan di `src/shared/component/`.
