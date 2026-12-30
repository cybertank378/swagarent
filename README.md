# Swagarent (`cybertank378/swagarent`)

Platform digital rental mobil terintegrasi (**Swagarent**) yang dibangun menggunakan **Next.js 16.5.3 (App Router)**, **React 19.3.1**, **TypeScript 5**, **Tailwind CSS 4**, dan **Prisma ORM 7.8.0** dengan pola **Clean / Hexagonal Architecture (Ports & Adapters)**.

## Fitur Utama & Target Pengembangan

1. **Katalog Armada & Profil Layanan Publik** — Landing page, katalog kendaraan, detail spesifikasi kendaraan (`/vehicle/[slug]`), paket destinasi wisata, dan halaman kontak.
2. **Autentikasi & RBAC (`ADMIN` & `CUSTOMER`)** — Login, register, verify email, forgot/reset password, change password, serta manajemen sesi berbasis JWT + HTTP-only Cookie.
3. **Manajemen Konten (CMS) & Dashboard** — Pengelolaan armada kendaraan (CRUD, galeri, FAQ, syarat & ketentuan, excluded), destinasi wisata, dan pengaturan situs melalui `/dashboard/<module>`.
4. **Cloud Media Storage (Cloudflare R2 / S3)** — Migrasi dari penyimpanan lokal (`LocalFileStorageService.ts`) ke Object Storage berbasis `StorageInterface` dengan dukungan dokumen privat melalui `/api/files/[documentId]`.
5. **Sistem Pemesanan (Booking) & Konfirmasi WhatsApp** — Pencegahan bentrok jadwal (*date overlap*), kalkulasi tarif di sisi server, pelacakan status sewa, dan integrasi konfirmasi WhatsApp.

## Struktur Direktori Utama

```text
├── prisma/                # schema.prisma, seed.ts, migrations/, dan seed/{data,lib,logs,seeders}/
├── src/
│   ├── app/
│   │   ├── (protected)/   # Dashboard terproteksi (dashboard/<module>/{create,[id],[id]/edit})
│   │   ├── (public)/      # Portal publik & alur autentikasi (login, register, dll.)
│   │   └── api/           # REST API (auth/*, files/[documentId], public/*, <module>/*)
│   ├── core/              # Fondasi Hexagonal (base, errors, response, types, utils, env.ts)
│   ├── libs/              # Utilitas global, Prisma, transaksi, paginasi
│   ├── modules/           # Modul domain bisnis (domain, application, infrastructure, presentation)
│   ├── sections/          # Feature UI Atomic Design (atoms, molecules, organisms, pages)
│   ├── security/          # RBAC, policyEngine, scopeGuard, fieldGuard, auditLogger, sidebar menu
│   ├── shared/            # Client utilities, routes, dan API client helpers
│   ├── shared-ui/         # Design System / reusable UI primitives & AppLayout/Sidebar/Topbar
│   └── proxy.ts           # Entry proxy Next.js
└── docs/                  # Dokumentasi arsitektur & panduan dev (docs/dev/*)
```

## Menjalankan Secara Lokal

```bash
# 1. Install dependensi
npm ci

# 2. Siapkan environment variables
cp .env.example .env

# 3. Generate Prisma Client & jalankan migrasi
npx prisma generate
npx prisma migrate deploy

# 4. Jalankan seeding data awal
npx prisma db seed

# 5. Jalankan development server
npm run dev
```

## Perintah Penting

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan Next.js development server |
| `npm run build` | Build produksi aplikasi |
| `npm run start` | Menjalankan production server |
| `npx biome check src` | Menjalankan lint & pemeriksaan format dengan Biome.js |
| `npx prisma generate` | Regenerasi Prisma Client |
| `npx prisma db seed` | Menjalankan seeding data (`prisma/seed.ts`) |

## Indeks Dokumentasi

- **Root:** `AGENTS.md`, `GEMINI.md`, `README.md`
- **`docs/`:** `ARCHITECTURE.md`, `CONSOLIDATION_PLAN.md`, `DATABASE.md`, `DECISIONS.md`, `DEPLOYMENT.md`, `DESIGN.md`, `MEMORY.md`, `PHASES.md`, `PRD.md`, `RULES.md`
- **`docs/dev/`:** `START_HERE.md`, `PROJECT_CONTEXT.md`, `CURRENT_STATE.md`, `MODULE_MAP.md`, `CODING_RULES.md`, `STANDING_RULES.md`, `TASKS.md`, `TECHNICAL_DEBT.md`, `RESOLVED.md`, `KNOWN_ISSUES.md`
