# Database Schema & Data Architecture (`DATABASE.md`)

## 1. Engine & Konfigurasi ORM
- **ORM:** Prisma ORM (`prisma/schema.prisma` dan `prisma.config.ts`).
- **Seeding:** Terpusat di `prisma/seed.ts` dengan data awal kendaraan di `prisma/data/vehicle.json` dan seeder di `prisma/seeders/vehicle.seeder.ts`.
- **Migrasi Tersedia (`prisma/migrations/`):**
  1. `20260506193350_init` — Inisialisasi skema inti `auth` dan `vehicle`.
  2. `20260507151642_add_security_entity` — Penambahan entitas keamanan.

## 2. Domain Model Saat Ini & Target Perluasan

| Domain | Entitas / Model | Fungsi Utama | Status |
| :--- | :--- | :--- | :--- |
| **Auth & Customer** | `User`, `Account`, `Session`, `VerificationRequest`, `CustomerProfile` | Autentikasi pengguna, manajemen sesi, dan profil penyewa | Aktif |
| **Vehicle (Armada)** | `Vehicle`, `VehicleGallery`, `VehicleFaq`, `VehicleTerm`, `VehicleExcluded` | Katalog armada, galeri foto, FAQ, syarat & ketentuan, dan item di luar paket | Aktif |
| **CMS (Target)** | `Destination`, `SiteSetting` | Manajemen paket destinasi wisata dan konfigurasi kontak/perusahaan | Target Fase 3 |
| **Booking (Target)** | `Booking`, `Payment` | Reservasi kendaraan, pencegahan *double booking*, dan status pembayaran | Target Fase 4 |

## 3. Strategi Penyimpanan Media
- URL gambar (`banner`, `gallery`, foto destinasi) disimpan sebagai string/path relatif pada database sehingga mudah berpindah dari `local` ke domain publik Cloudflare R2 (`R2_PUBLIC_URL`).
