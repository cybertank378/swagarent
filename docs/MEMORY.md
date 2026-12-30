# Project Memory, Audit Findings & Technical Debt (`MEMORY.md`)

Dokumen ini merekam hasil audit dan status terkini repositori `cybertank378/swagarent`.

## 1. Fondasi & Fitur yang Sudah Selesai
- **Arsitektur DDD Modular:** 5 modul aktif (`auth`, `vehicle`, `destination`, `settings`, `booking`).
- **Core, Security & Storage:** `src/core/env.ts`, `src/core/utils/HttpResultHandler.ts`, `src/core/utils/sanitizeHtml.ts`, `src/security/` (RBAC 2 peran: `ADMIN` & `CUSTOMER`), `src/proxy.ts`, `R2StorageService.ts` (presigned URL + prefix `private/kyc/`), dan `/api/files/[documentId]/route.ts`.
- **UI & Struktur Target:** `src/shared-ui/{components,layout}`, auth flow lengkap di `src/app/(public)/`, dashboard terproteksi di `src/app/(protected)/dashboard/` (`vehicles`, `destinations`, `settings`, `bookings`, `profile`), dan form pemesanan terintegrasi di `/vehicle/[slug]`.
- **Optimasi & Seeding:** Aset gambar > 1 MB dikonversi ke `.webp` (-92,4%) dan struktur seeding dirapikan di `prisma/seed/{data,lib,seeders}/`.

## 2. Catatan Teknis yang Perlu Ditindaklanjuti
1. **Type Check Lama (`KI-004`):** `npm run build` (Next.js 16.5.3 / React 19.3.1) lulus kompilasi Turbopack, tetapi gagal pada tahap *type check* di `src/libs/enums.ts` serta modul lama `auth`/`vehicle`.
2. **Biome (`KI-005`):** `npx biome check src` (408 file) mencatat 89 error (terutama `globals.css` dan file `src/shared-ui/components/` yang baru dimasukkan). Seluruh file fitur baru sudah bersih (`0 error`).
3. **Backend `/api/auth/change-password` (`KI-007`):** Perlu ditambahkan untuk melengkapi halaman `/change-password`.
4. **Database Produksi:** Skema sudah disinkronkan di lokal via `npx prisma db push`; siapkan migrasi formal untuk produksi (`npx prisma migrate deploy`).
