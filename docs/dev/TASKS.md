# TASKS — Checklist Transformasi Swagarent (Antigravity & Gemini)

## Fase 1 — Cleanup, Env, Struktur, Storage R2 & Optimasi Aset
- [x] Konsolidasi `HttpResultHandler.ts` ke `src/core/utils/HttpResultHandler.ts` dan hapus duplikatnya.
- [x] Sentralisasi konfigurasi environment di `src/core/env.ts` dengan validasi Zod.
- [x] Seragamkan folder `usecases/`, `organisms/`, `atoms/`, siapkan `src/shared-ui/`, dan konsolidasikan `Button.tsx`.
- [x] Instal `@aws-sdk/client-s3` & `@aws-sdk/s3-request-presigner`, upgrade `R2StorageService.ts` (presigned URL & prefix `private/kyc/`), serta buat `/api/files/[documentId]/route.ts`.
- [x] Lengkapi `.env.example` sesuai `docs/DEPLOYMENT.md`.
- [x] Konversi aset gambar besar (> 1 MB) di `public/assets/images/` ke `.webp` (-92,4%) dan hapus file sumber lama.
- [x] Rapikan struktur seeding ke `prisma/seed/{data,lib,seeders}/` dengan `prisma/seed.ts` idempoten.

## Fase 2 — Keamanan, RBAC & Autentikasi UI
- [x] Bangun fondasi `src/security/` (`Permissions`, `rbacConfig`, `AuthContext`, `policyEngine`, `scopeGuard`, `fieldGuard`, `auditLogger`, `sidebar/getSidebarMenu.ts`).
- [x] Perbarui `CookieService` & `LoginUseCase` (`HttpOnly`, `SameSite=Lax`, `Secure` di produksi) serta `src/proxy.ts` (security headers & RBAC).
- [x] Bangun 6 halaman auth flow di `src/app/(public)/` (`login`, `register`, `verify-email`, `forgot-password`, `reset-password`, `change-password`) dan hapus duplikat `src/app/(auth)/`.

## Fase 3 — Manajemen Konten (CMS) & Dashboard Terproteksi
- [x] Bangun `src/app/(protected)/layout.tsx`, `AdminDashboard.tsx`, `CustomerDashboard.tsx`, dan `/dashboard/page.tsx`.
- [x] Bangun CRUD armada di `src/app/(protected)/dashboard/vehicles/` (`page`, `create`, `[id]`, `[id]/edit`).
- [x] Bangun modul `destination` & `settings`, utilitas `sanitizeHtml.ts`, API `/api/destinations/` & `/api/settings/` (`_factory.ts` + guard `ADMIN`).
- [x] Bangun halaman CMS `/dashboard/destinations/` (`page`, `create`, `[id]`, `[id]/edit`) dan `/dashboard/settings/page.tsx`.
- [x] Perbarui halaman publik `/destination`, `Footer`, dan `WhatsAppFloatingButton` agar membaca data dinamis dengan fallback aman.

## Fase 4 — Modul Booking, Payment & Portal Customer
- [x] Perluas `prisma/schema.prisma` dengan `Booking` (`bookingCode` unik) dan `Payment` (`PaymentStatus`).
- [x] Bangun `src/modules/booking/` (anti *double booking*, kalkulasi harga di server, `booking.validator.ts`) dan REST API `/api/booking/` (`_factory.ts`, `route.ts`, `[id]/route.ts`, `[id]/payment/route.ts`).
- [x] Integrasikan `VehicleBookingForm` di `/vehicle/[slug]` (`POST /api/booking` → WhatsApp dengan kode booking server).
- [x] Bangun UI `/dashboard/bookings`, `/dashboard/bookings/[id]`, dan `/dashboard/profile` (upload KYC privat via `/api/customer/profile` & `/api/files/[documentId]`).

## Backlog / Follow-up
- [ ] Jalankan `npx prisma migrate dev` pada instance PostgreSQL aktif untuk menerapkan `TourDestination`, `SiteSetting`, `Booking`, dan `Payment`.
- [ ] Selaraskan ketidaksinkronan `prisma/schema.prisma` vs kode lama modul `auth`/`vehicle` (`KI-004`) agar tahap *type check* `npm run build` lulus penuh.
- [ ] Rapikan 30 error Biome bawaan di file lama (`KI-005`).
- [ ] Tambahkan endpoint backend `/api/auth/change-password/route.ts` untuk form `/change-password`.
