# GEMINI.md — Panduan Konteks Khusus Gemini (`cybertank378/swagarent`)

File ini menyediakan ringkasan operasional cepat agar Gemini dapat langsung memahami arsitektur, konvensi, dan prioritas pengembangan pada repositori **Swagarent (`cybertank378/swagarent`)**.

## Ringkasan Proyek
- **Nama Aplikasi:** Swagarent (`cybertank378/swagarent`) — Platform Rental Mobil, CMS, & Booking System.
- **Runtime & Stack:** Next.js 16.5.3 App Router, React 19.3.1, TypeScript 5 (Strict Mode), Tailwind CSS 4, Prisma ORM 7.8.0 (`prisma/schema.prisma` + `prisma/seed/`), Redis Cache, Biome.js 2.4 (`biome.json`), Vitest 3.2.
- **Pola Arsitektur:** Hexagonal Architecture / DDD Modular per modul di `src/modules/`, Atomic Design UI di `src/sections/` (`atoms/`, `molecules/`, `organisms/`, `pages/`), Design System di `src/shared-ui/`, Dependency Injection via `_factory.ts`, dan keamanan RBAC di `src/security/`.

## Aturan Interaksi & Eksekusi
1. **Bahasa:** Gunakan Bahasa Indonesia untuk dokumentasi, komentar bisnis, dan pesan UI; gunakan Bahasa Inggris untuk penamaan simbol kode (class, interface, file, tipe, dan skema Prisma).
2. **Keamanan Wajib:**
   - Setiap mutasi pada Route Handlers (`/api/<module>/*`) wajib memanggil guard sesi & otorisasi di `src/security/` (`AuthContext.ts`, `policyEngine.ts`, `scopeGuard.ts`, `rbacConfig.ts`).
   - File privat (KTP/SIM penyewa) wajib disajikan melalui `/api/files/[documentId]/route.ts` dengan verifikasi RBAC / pemilik dokumen.
   - Cookie sesi wajib `HttpOnly; SameSite=Lax; Secure` (saat produksi).
3. **Prioritas Pengembangan (Lihat `docs/dev/TASKS.md` & `docs/MEMORY.md`):**
   - Migrasi penyimpanan media dari `LocalFileStorageService.ts` ke `R2StorageService.ts` (Cloudflare R2 / S3) melalui `StorageInterface`.
   - Bangun halaman UI di `src/app/(public)/` untuk alur autentikasi (`login`, `register`, `verify-email`, `forgot-password`, `reset-password`, `change-password`).
   - Bangun Dashboard CMS di `src/app/(protected)/dashboard/<module>/` (`vehicles`, `destinations`, `bookings`, `settings`, `users`).
   - Perluas `prisma/schema.prisma` dengan model `Destination`, `SiteSetting`, `Booking`, dan `Payment`.

## Peta Cepat Direktori
- `prisma/` — `schema.prisma`, `seed.ts`, `migrations/`, dan `seed/{data,lib,logs,seeders}/`.
- `src/app/(public)/` — Portal publik & halaman auth flow (`login`, `register`, `verify-email`, `forgot-password`, `reset-password`, `change-password`).
- `src/app/(protected)/dashboard/` — Panel admin & customer (`<module>/create`, `[id]`, `[id]/edit`, `components/`).
- `src/app/api/` — REST API (`auth/*`, `files/[documentId]`, `public/*`, `<module>/*` dengan `_factory.ts`).
- `src/core/` — `base/`, `errors/`, `response/`, `types/`, `utils/`, `env.ts`.
- `src/libs/` — `prisma.ts`, `PrismaTransaction.ts`, `DatabaseTransaction.ts`, `buildPaginationQuery.ts`, `enums.ts`, dll.
- `src/modules/` — Modul domain bisnis (`auth`, `vehicle`, target: `destination`, `settings`, `booking`).
- `src/sections/` — Feature UI Atomic Design (`atoms/`, `molecules/`, `organisms/`, `pages/`).
- `src/security/` — RBAC, Policy Engine, Audit Logger, Field/Scope Guard, dan `sidebar/getSidebarMenu.ts`.
- `src/shared/` — `constants/routes.ts`, `helpers/`, dan `lib/api/`.
- `src/shared-ui/` — Komponen UI primitif (`components/`) & layout (`layout/AppLayout.tsx`, `AppSidebar.tsx`, `AppTopbar.tsx`).
- `src/proxy.ts` — Proxy entry Next.js (security headers & routing guard).
- `docs/` — Dokumentasi terstruktur lengkap (`ARCHITECTURE`, `CONSOLIDATION_PLAN`, `DATABASE`, `DECISIONS`, `DEPLOYMENT`, `DESIGN`, `MEMORY`, `PHASES`, `PRD`, `RULES`) dan `docs/dev/` (`START_HERE`, `PROJECT_CONTEXT`, `CURRENT_STATE`, `MODULE_MAP`, `CODING_RULES`, `STANDING_RULES`, `TASKS`, `TECHNICAL_DEBT`, `RESOLVED`, `KNOWN_ISSUES`).
