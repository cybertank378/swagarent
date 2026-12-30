# AGENTS.md — Project Agent Operating Rules (`cybertank378/swagarent`)

Dokumen ini mengikat seluruh AI Coding Agents (Antigravity, Gemini, Claude, dll.) yang bekerja pada repositori **Swagarent (`cybertank378/swagarent`)**.

## 1. Sumber Kebenaran Wajib Baca
Sebelum mengubah kode, baca dokumen relevan berikut (sesuai struktur `docs/`):
1. `docs/dev/START_HERE.md` — Orientasi cepat & urutan baca dokumen.
2. `docs/RULES.md` & `docs/dev/CODING_RULES.md` — Aturan TypeScript ketat, Biome, keamanan, dan konvensi commit.
3. `docs/ARCHITECTURE.md` — Batas layer Hexagonal (Domain/Application/Infrastructure/Presentation), route groups, dan struktur modul.
4. `docs/DATABASE.md` — Skema Prisma, aturan migrasi, dan strategi seeding (`prisma/seed/`).
5. `docs/MEMORY.md` & `docs/dev/TECHNICAL_DEBT.md` — Utang teknis dan anomali yang sedang dirapikan.
6. `docs/dev/TASKS.md` & `docs/CONSOLIDATION_PLAN.md` — Daftar pekerjaan bertahap dan rencana konsolidasi.

## 2. Batasan Arsitektur (Hard Constraints)
- **Hexagonal Isolation:** Folder `src/modules/<mod>/domain/` DILARANG mengimpor `next/*`, `@prisma/client`, atau SDK storage eksternal.
- **No Barrel Exports Baru:** DILARANG membuat file `index.ts` hanya untuk re-export. Impor langsung dari file sumber (`@/modules/...`, `@/core/...`, `@/shared-ui/...`).
- **Zero `any`:** DILARANG menggunakan tipe `any`. Gunakan `unknown` + validasi Zod atau type guard eksplisit.
- **Storage Abstraction:** Seluruh upload media (banner armada, galeri, foto destinasi, dokumen privat KTP/SIM) wajib melalui `StorageInterface` (`R2StorageService` saat `STORAGE_DRIVER=r2`, dan `LocalFileStorageService` khusus fallback `local`).
- **Security & RBAC:** Semua route `/dashboard/*` dan endpoint mutasi (`POST`, `PUT`, `PATCH`, `DELETE`) wajib memeriksa sesi JWT dan guard di `src/security/` (`policyEngine.ts`, `scopeGuard.ts`, `rbacConfig.ts`). Peran resmi: `ADMIN` dan `CUSTOMER`.
- **Single Source of Truth Env:** Gunakan `src/core/env.ts` untuk seluruh pembacaan variabel lingkungan.
- **Struktur Folder Standar:**
  - `prisma/seed/data/`, `prisma/seed/lib/`, `prisma/seed/seeders/`
  - `src/app/(protected)/dashboard/<module>/` (list, `create/`, `[id]/`, `[id]/edit/`)
  - `src/app/(public)/` (landing, katalog, auth flow: `login`, `register`, `verify-email`, `forgot-password`, `reset-password`, `change-password`)
  - `src/modules/<module>/{application/{services,usecases},domain/{builders,dto,entities,interfaces,mappers,policies,types,value-objects},infrastructure/{http,repo,validators},presentation/hooks}`
  - `src/sections/<module>/{atoms,molecules,organisms,pages}`
  - `src/shared-ui/{components,layout}`
  - `src/proxy.ts`

## 3. Verifikasi Wajib Sebelum Selesai
1. Jalankan `npx biome check src` dan pastikan `0 error`.
2. Jika mengubah `prisma/schema.prisma`, jalankan `npx prisma generate` dan buat migrasi terukur.
3. Jika menambah endpoint API baru di `src/app/api/<module>/`, wajib lengkapi dengan `_factory.ts`, validasi Zod, guard RBAC (`src/security/`), dan perbarui `docs/dev/CURRENT_STATE.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
