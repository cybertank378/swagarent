# Swagarent (`cybertank378/swagarent`)

Platform digital rental mobil terintegrasi (**Swagarent**) yang dibangun menggunakan **Next.js 16.5.3 (App Router)**, **React 19.3.1**, **TypeScript 5**, **Tailwind CSS 4**, dan **Prisma ORM 7.8.0** dengan pola **Clean / Hexagonal Architecture (Ports & Adapters)** serta **Atomic Design**.

## Fitur Utama

1. **Katalog Armada & Portal Publik Dinamis** — Landing page (`/`), Hero Carousel dinamis, katalog kendaraan (`/vehicle`), detail spesifikasi (`/vehicle/[slug]`), paket destinasi wisata (`/destination`), dan halaman kontak (`/contact`). Seluruh data konten & kontak ditarik langsung dari PostgreSQL (`force-dynamic`).
2. **Autentikasi, RBAC & Keamanan** — Login, register, verify email, forgot/reset password, change password, sesi JWT berbasis HTTP-only Cookie, rate limiting (`src/security/rateLimiter.ts` + `src/proxy.ts`), security headers + CSP (`next.config.ts`), dan halaman error lengkap Bahasa Indonesia (400/401/403/404/429/500/503 + OfflineBanner).
3. **Dashboard CMS & Master Data (`/dashboard/*`)**:
   - **Armada Kendaraan** (`/dashboard/vehicles`): CRUD unit, galeri foto, FAQ, syarat & ketentuan, serta excluded.
   - **Hero Carousel** (`/dashboard/heroes`): kelola slide utama landing page.
   - **Destinasi Wisata** (`/dashboard/destinations`): kelola paket wisata & highlight rute.
   - **Booking & Pembayaran** (`/dashboard/bookings`): pencegahan bentrok jadwal (*date overlap*), kalkulasi harga di sisi server, verifikasi pembayaran, dan konfirmasi WhatsApp.
   - **Pengguna & Profil KYC** (`/dashboard/users`, `/dashboard/profile`): kelola akun & dokumen privat KTP/SIM via `/api/files/[documentId]`.
   - **Role & Permission** (`/dashboard/roles`): kelola role, permission, dan relasi `RolePermission` (role sistem `ADMIN` & `CUSTOMER` dilindungi).
   - **Menu Navigasi** (`/dashboard/menus`): master data hierarki menu & relasi `MenuPermission`.
   - **Log Audit** (`/dashboard/audit-logs`): pemantauan seluruh mutasi admin dengan filter modul, pencarian, paginasi, dan inspeksi JSON `oldData` / `newData`.
   - **Pengaturan Situs, SEO & Analytics** (`/dashboard/settings`): identitas brand, WhatsApp, alamat, jam operasional, meta SEO, `robots: index/follow`, Google Site Verification, **Google Analytics (GA4)**, dan **Google Tag Manager (GTM)** langsung di database (`site_settings`).
4. **Cloud Media Storage (Cloudflare R2 / S3)** — Abstraksi `StorageInterface` (`R2StorageService` untuk produksi, `LocalStorageService` untuk fallback lokal) dengan validasi tipe MIME dan batas ukuran file.
5. **SEO Teknis & Rich Results** — `generateMetadata()` dinamis di `layout.tsx` & `/`, `sitemap.ts` & `robots.ts` berbasis database, serta JSON-LD `Organization` (dengan `sameAs` Instagram `@swagarent2025`), `Product`, `FAQPage`, dan `BreadcrumbList` di `/vehicle/[slug]`.

## Struktur Direktori Utama

```text
├── prisma/                # schema.prisma, seed.ts, migrations/, dan seed/{data,lib,seeders}/
├── scripts/               # db-backup.ts, db-restore.ts, backup-db.sh
├── src/
│   ├── app/
│   │   ├── (protected)/   # Dashboard terproteksi (sidebar collapsible & topbar dinamis)
│   │   ├── (public)/      # Portal publik & alur autentikasi
│   │   └── api/           # REST API (auth, booking, destinations, heroes, roles, menus, audit-logs, settings, users, vehicle, files, health)
│   ├── core/              # Fondasi Hexagonal (base, errors, response, types, utils, env.ts)
│   ├── libs/              # Utilitas global, Prisma singleton, SEO config, company config
│   ├── modules/           # Modul domain bisnis (domain, application, infrastructure, presentation)
│   ├── sections/          # Feature UI Atomic Design (atoms, molecules, organisms, pages)
│   ├── security/          # RBAC, policyEngine, rateLimiter, auditLogger, sidebar menu
│   ├── shared/            # Client utilities, storage (R2/Local), layout publik (Header/Footer)
│   ├── shared-ui/         # Design System / reusable UI primitives & AppLayout/AppSidebar/AppTopbar
│   └── proxy.ts           # Proxy Next.js (security headers, rate limiting, auth/RBAC guard)
├── Dockerfile             # Multi-stage production build (Node 22 Alpine + Prisma + PM2)
├── docker-compose-swaga.yml # Compose Dokploy + Traefik + saas-db-network + Tailscale
├── ecosystem.config.cjs   # Konfigurasi runtime PM2 (port 7000)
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

# 4. Jalankan seeding data awal (admin, menus, heroes, vehicles, destinations, site_settings)
npx prisma db seed

# 5. Jalankan development server
npm run dev
```

## Deployment Produksi (Docker + PM2 + Dokploy/Traefik)

Pastikan seluruh variabel rahasia (`DATABASE_URL`, `REDIS_URL`, `JWT_*`, `STORAGE_DRIVER`, `R2_*`, `SEED_ADMIN_*`) sudah diatur melalui `.env` atau Environment Variables di Dokploy (untuk Docker, arahkan `DATABASE_URL` ke nama host service PostgreSQL di `saas-db-network`, bukan `localhost`).

```bash
# Build & jalankan stack Docker (PM2 pada port 7000 + healthcheck /api/health)
docker compose -f docker-compose-swaga.yml up -d --build

# Jalankan migrasi pada database produksi
npx prisma migrate deploy
```

> **Catatan Database Eksisting:** Jika database sebelumnya dibuat dengan `prisma db push`, tandai migrasi baseline terlebih dahulu dengan `npx prisma migrate resolve --applied <nama_migrasi>` sebelum `npx prisma migrate deploy`.

## Backup & Restore Database

Tersedia skrip TypeScript (`scripts/db-backup.ts`, `scripts/db-restore.ts`) dan skrip cron Bash (`scripts/backup-db.sh`).

```bash
# Backup (mode Docker default atau lokal)
npm run db:backup -- --docker
npm run db:backup -- --local

# Restore (wajib flag --confirm)
npm run db:restore -- --docker --latest --confirm --restart
npm run db:restore -- --local --file="backups/swagarent_20261231_011800.sql.gz" --confirm

# Cron bash terkompresi + upload opsional ke R2/S3 (S3_BACKUP_BUCKET)
DATABASE_URL="postgresql://..." bash scripts/backup-db.sh
```

## Perintah Penting

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan Next.js development server |
| `npm run build` | Build produksi aplikasi |
| `npm run start` | Menjalankan production server |
| `npm run test` | Menjalankan unit test dengan Vitest (`25/25` lulus) |
| `npx biome check src --diagnostic-level=error` | Pemeriksaan lint & error dengan Biome.js |
| `npx tsc --noEmit` | Pengecekan tipe TypeScript |
| `npx prisma generate` | Regenerasi Prisma Client |
| `npx prisma migrate deploy` | Menerapkan migrasi formal ke database |
| `npx prisma db seed` | Menjalankan seeding idempoten (`prisma/seed.ts`) |
| `npm run db:backup` | Backup database terkompresi `.sql.gz` + SHA-256 |
| `npm run db:restore` | Restore database dari file backup (wajib `--confirm`) |

## Indeks Dokumentasi

- **Root:** `AGENTS.md`, `GEMINI.md`, `README.md`
- **`docs/`:** `ARCHITECTURE.md`, `CONSOLIDATION_PLAN.md`, `DATABASE.md`, `DECISIONS.md`, `DEPLOYMENT.md`, `DESIGN.md`, `MEMORY.md`, `PHASES.md`, `PRD.md`, `RULES.md`
- **`docs/dev/`:** `START_HERE.md`, `PROJECT_CONTEXT.md`, `CURRENT_STATE.md`, `MODULE_MAP.md`, `CODING_RULES.md`, `STANDING_RULES.md`, `TASKS.md`, `TECHNICAL_DEBT.md`, `RESOLVED.md`, `KNOWN_ISSUES.md`
