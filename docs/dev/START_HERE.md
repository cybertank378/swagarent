# START_HERE — Swagarent (`cybertank378/swagarent`)

> **Panduan Orientasi Cepat untuk AI Agent (Antigravity & Gemini) & Developer**
> Mengikuti struktur `dev-docs-ai-templates` & prinsip *vibecoding* (`cpjet64/vibecoding`).

## 1. Identitas Proyek
- **Nama Proyek:** Swagarent (`swagarent`) — Platform Rental Mobil & CMS
- **Repositori:** `cybertank378/swagarent`
- **Arsitektur:** Hexagonal Architecture / DDD Modular (`domain/`, `application/`, `infrastructure/`, `presentation/`) di Next.js App Router
- **Stack Utama:** Next.js 16.5.3 App Router, React 19.3.1, TypeScript 5 (Strict), Tailwind CSS 4, Prisma ORM 7.8.0, Redis, Biome.js 2.4, Vitest 3.2
- **Fokus Transformasi Saat Ini:**
  1. Migrasi penyimpanan media dari **LocalStorage (`LocalStorageService.ts`)** ke **Cloud Object Storage (Cloudflare R2 / S3)**
  2. Pembangunan **Manajemen Konten (CMS)** & **Dashboard Admin / Customer**
  3. Penambahan modul **Booking & Transaksi** (real-time availability & invoice)

## 2. Urutan Baca Wajib Sebelum Mulai Bekerja
1. `PROJECT_CONTEXT.md` — Visi produk, arsitektur, RBAC, dan ringkasan API.
2. `CURRENT_STATE.md` — Status aktual repositori & gap yang harus ditutup.
3. `MODULE_MAP.md` — Peta modul domain (`auth`, `vehicle`, `cms`, `booking`, `storage`).
4. `CODING_RULES.md` — Aturan TypeScript, Biome, batas layer Hexagonal, dan Git workflow.
5. `STANDING_RULES.md` — Aturan keamanan OWASP & ISO/IEC 27001 yang tidak boleh dilanggar.
6. `TASKS.md` — Daftar pekerjaan bertahap (Fase 1 s/d Fase 4).
7. `TECHNICAL_DEBT.md` — Daftar tumpang-tindih file & utang teknis yang perlu dirapikan.
8. `RESOLVED.md` — Daftar isu & perbaikan yang sudah selesai.
9. `KNOWN_ISSUES.md` — Catatan masalah aktif & mitigasinya.

## 3. Aturan Kritis (Ringkas)
- **Zero `any` & No Barrel Exports:** Dilarang menggunakan `any` dan dilarang membuat `index.ts` khusus re-export baru.
- **Storage Abstraction:** Wajib melalui `StorageInterface.ts`; dilarang menulis langsung ke disk lokal (`fs.writeFile`) di luar `LocalStorageService.ts` (khusus fallback dev).
- **Validasi Boundary:** Semua input dari `NextRequest`, `FormData`, dan Server Actions wajib divalidasi menggunakan **Zod**.
