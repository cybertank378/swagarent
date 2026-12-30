# CURRENT_STATE — Status Aktual Proyek (`cybertank378/swagarent`)

> Diperbarui berdasarkan verifikasi akhir Fase 1–4 pada `cybertank378/swagarent`.

## 1. Status Fase Pengembangan
- **Core, Env & Utility (Selesai):**
  - Duplikat `HttpResultHandler.ts` dikonsolidasikan ke `src/core/utils/HttpResultHandler.ts`.
  - Konfigurasi environment terpusat di `src/core/env.ts` dengan validasi Zod (`EnvSchema`, `R2EnvSchema`, `getEnv()`, `getRequiredEnv()`, `getR2Env()`).
  - Utilitas sanitasi XSS tersedia di `src/core/utils/sanitizeHtml.ts`.
- **Struktur Folder & `src/shared-ui/` (Selesai):**
  - Folder diseragamkan ke `usecases/`, `organisms/`, dan `atoms/` (seluruh import terkait diperbarui).
  - `src/shared-ui/components/` (`Button.tsx`, `TextField.tsx`, `Form/*`) dan `src/shared-ui/layout/` (`AppLayout.tsx`, `AppSidebar.tsx`, `AppTopbar.tsx`, `sidebar/RecursiveSidebarItem.tsx`) sudah tersedia.
  - Duplikat `Button.tsx` di `sections/vehicle/atoms/` dan `sections/destination/atoms/` sudah dihapus.
- **Storage Media Cloudflare R2 / S3 & Privat KYC (Selesai):**
  - `@aws-sdk/client-s3` dan `@aws-sdk/s3-request-presigner` terinstal.
  - `R2StorageService.ts` mendukung upload, delete, validasi MIME/ukuran 5 MB, pemisahan prefix publik (`vehicles/`, `destinations/`) & privat (`private/kyc/`), serta `getSignedUrl()`.
  - Endpoint privat `src/app/api/files/[documentId]/route.ts` melayani presigned URL / streaming file dengan verifikasi RBAC (pemilik dokumen atau `ADMIN`).
  - `.env.example` lengkap sesuai `docs/DEPLOYMENT.md`.
- **Optimasi Aset & Seeding Prisma (Selesai):**
  - 4 gambar besar (> 1 MB) di `public/assets/images/` telah dikonversi ke `.webp` (12,30 MB → 0,93 MB, -92,4%) dan file lama dihapus.
  - Struktur seeding dirapikan ke `prisma/seed/{data,lib,seeders}/` dengan `prisma/seed.ts` sebagai entry point tunggal & idempoten.
- **Keamanan, RBAC & Proxy (Selesai):**
  - `src/security/` lengkap (`Permissions.ts`, `rbacConfig.ts`, `AuthContext.ts`, `policyEngine.ts`, `scopeGuard.ts`, `fieldGuard.ts`, `auditLogger.ts`, `sidebar/getSidebarMenu.ts`).
  - `CookieService.ts` dan `LoginUseCase.ts` menyimpan `access_token` dan `refresh_token` (`HttpOnly`, `SameSite=Lax`, `Secure` di produksi).
  - `src/proxy.ts` memasang security headers dasar dan melindungi `/admin/*`, `/dashboard/*` (beserta sub-route CMS khusus `ADMIN`), serta mutasi `/api/vehicle/*`, `/api/cms/*`, `/api/destinations/*`, `/api/settings/*`, `/api/booking/*`, dan `/api/files/*`.
- **Auth Flow UI (`src/app/(public)/`) (Selesai):**
  - Halaman `/login`, `/register`, `/verify-email`, `/forgot-password`, `/reset-password`, dan `/change-password` sudah tersedia (route lama `src/app/(auth)/` telah dihapus untuk menghindari konflik URL).
- **Dashboard Terproteksi & CMS (`src/app/(protected)/dashboard/`) (Selesai):**
  - Layout dinamis berbasis peran (`ProtectedShell`, `AdminDashboard`, `CustomerDashboard`).
  - CRUD Armada (`/dashboard/vehicles` + `create`, `[id]`, `[id]/edit` beserta Galeri, FAQ, Terms, Excluded).
  - CMS Destinasi (`/dashboard/destinations` + `create`, `[id]`, `[id]/edit`) & Pengaturan Situs (`/dashboard/settings`) terhubung ke `/api/destinations/` dan `/api/settings/` (dengan `_factory.ts` & sanitasi XSS).
  - Halaman publik `/destination`, `Footer`, dan `WhatsAppFloatingButton` membaca data dinamis dengan fallback aman.
- **Booking, Payment & Profil KYC (Selesai):**
  - Model Prisma `Booking` (dengan `bookingCode` unik) dan `Payment` (dengan `PaymentStatus`).
  - Modul `src/modules/booking/` lengkap dengan cek bentrok tanggal (`date overlap`), kalkulasi harga di server, `booking.validator.ts`, dan API `/api/booking/` (`_factory.ts`, `route.ts`, `[id]/route.ts`, `[id]/payment/route.ts`).
  - Form pemesanan `/vehicle/[slug]` (`VehicleBookingForm.tsx`) menyimpan ke `POST /api/booking` terlebih dahulu sebelum membuka WhatsApp dengan kode booking server.
  - UI `/dashboard/bookings`, `/dashboard/bookings/[id]`, dan `/dashboard/profile` (terhubung ke `/api/customer/profile` & `/api/files/[documentId]`).

## 2. Hasil Verifikasi Akhir
- **Database Sync:** `npx prisma db push` — **sinkron** (`localhost:5432/swagarent`).
- **`npx prisma generate`:** **Lulus** (`v7.8.0` ke `src/generated/prisma` dalam 367 ms).
- **`npm run test` (Vitest 3.2.7):** **Lulus** (3 test files, 17/17 tests passed dalam 1,57 s).
- **`npm run build` (Next.js 16.5.3 / React 19.3.1):** **Kompilasi Turbopack berhasil**, tetapi gagal pada tahap *type check* akibat error lama bawaan di `src/libs/enums.ts` serta modul `auth`/`vehicle` (`KI-004`).
- **`npx biome check src`:** **408 file diperiksa** — 89 error, 34 warning, 5 info (sebagian besar berasal dari file `src/shared-ui/components/` yang baru dimasukkan serta error lama `KI-005`).
- **Arsitektur Minimal `page.tsx`:** Seluruh 20 `page.tsx` auth & dashboard adalah wrapper tipis yang memanggil `src/sections/<module>/pages/*.tsx`.
- **Manajemen Pengguna & CI:** `/api/users/`, `/dashboard/users/`, `auditLogger.ts`, `vitest.config.ts`, dan `.github/workflows/ci.yml` sudah tersedia.
