# PRODUCTION DEPLOYMENT RULES & SECURITY GATE

**Proyek:** `cybertank378/swagarent` (Next.js App Router + PostgreSQL + Prisma + Cloudflare R2)\
**Status:** Wajib Dipenuhi Sebelum Go-Live (Zero-Exception Gate)

> **Prinsip Utama:** Keamanan (*Security*) adalah syarat tertinggi. Jika satu saja aturan pada **Bagian 1 (Security Gate)** belum terpenuhi, deployment ke lingkungan produksi **DILARANG** dilanjutkan (*No-Go*).

---

## 1. Security Gate (Prioritas Tertinggi / Wajib 100%)

### 1.1 Autentikasi, Sesi & Cookie

* \[ \] **`JWT_SECRET` Kuat & Unik:** Wajib menggunakan string acak kriptografis minimal 32 byte (contoh: `openssl rand -base64 48`), berbeda dari *staging*/*development*, dan tidak pernah di-*commit* ke Git.
* \[ \] **Cookie Sesi Terproteksi:** `CookieService.ts` wajib menyetel atribut:
  * `HttpOnly: true` (mencegah pencurian token via XSS).
  * `Secure: true` saat `NODE_ENV === "production"` (hanya dikirim via HTTPS).
  * `SameSite: "lax"` atau `"strict"` (mitigasi CSRF).
* \[ \] **Endpoint Autentikasi Lengkap:** Seluruh alur auth (`/api/auth/login`, `/register`, `/logout`, `/verify-email`, `/forgot-password`, `/reset-password`, `/change-password`) wajib aktif, menggunakan hashing password kuat (bcrypt/argon2), serta memverifikasi token/sesi di server.

### 1.2 Otorisasi & RBAC (Zero-Trust Server-Side)

* \[ \] **Guard Wajib pada Seluruh Mutasi & Dashboard:** Setiap endpoint mutasi (`POST`, `PUT`, `PATCH`, `DELETE`) pada `/api/vehicle/*`, `/api/destinations/*`, `/api/settings/*`, `/api/booking/*`, `/api/users/*`, dan `/api/files/*` wajib memverifikasi sesi & peran (`ADMIN` vs `CUSTOMER`) di sisi server melalui `src/security/` (`policyEngine`, `scopeGuard`, `fieldGuard`).
* \[ \] **Isolasi Data Pelanggan (Anti-IDOR):** `CUSTOMER` hanya boleh membaca, memperbarui, atau mengunduh booking dan dokumen KYC (KTP/SIM) miliknya sendiri.
* \[ \] **Server-Side Price Calculation:** Pada modul `booking`, kalkulasi `totalPrice` wajib dihitung ulang di server dari harga kendaraan di database + durasi + tipe layanan. Abaikan seluruh nilai harga yang dikirim oleh *client*.
* \[ \] **Audit Logging Aktif:** Seluruh mutasi kritikal (ubah status booking, hapus armada, ubah peran user, ubah `SiteSetting`, dan akses dokumen KYC) wajib tercatat melalui `src/security/auditLogger.ts`.

### 1.3 Keamanan Storage & Dokumen Privat (Cloudflare R2)

* \[ \] **Prefix Privat Terpisah:** Dokumen sensitif pelanggan (KTP/SIM) wajib disimpan pada prefix `private/kyc/` di bucket privat Cloudflare R2—tidak boleh dapat diakses melalui URL publik.
* \[ \] **Streaming / Presigned URL Berumur Pendek:** Akses dokumen privat hanya melalui `/api/files/[documentId]` setelah lolos pemeriksaan RBAC, dengan *presigned URL* berdurasi singkat (misalnya 60–300 detik).
* \[ \] **Validasi Upload Ketat:** Validasi *whitelist* tipe MIME (`image/jpeg`, `image/png`, `image/webp`) dan batas ukuran maksimum file di sisi server sebelum upload ke R2.

### 1.4 Proteksi Web, XSS, Rate Limiting & Headers

* \[ \] **Sanitasi Konten CMS (Anti-XSS):** Seluruh konten HTML/rich-text dari modul `destination` dan `settings` wajib disanitasi sebelum dirender ke halaman publik.
* \[ \] **Security Headers Aktif di `src/proxy.ts` / `next.config`:**
  * `Strict-Transport-Security` (HSTS)
  * `X-Content-Type-Options: nosniff`
  * `X-Frame-Options: DENY`
  * `Referrer-Policy: strict-origin-when-cross-origin`
  * `Content-Security-Policy` (CSP) sesuai domain R2 & font yang dipakai
* \[ \] **Rate Limiting:** Terapkan pembatasan request (via Redis / reverse proxy) pada endpoint rawan *brute-force* (`/api/auth/login`, `/api/auth/register`, `/api/auth/forgot-password`, dan `POST /api/booking`).
* \[ \] **TLS / HTTPS Wajib:** Seluruh trafik produksi wajib melalui HTTPS (Cloudflare / Nginx / platform host) dengan redirect otomatis dari HTTP ke HTTPS.
* \[ \] **Error Masking:** Respons error produksi tidak boleh membocorkan *stack trace*, query SQL, nama tabel internal, atau nilai variabel lingkungan.

### 1.5 Manajemen Rahasia (*Secrets*)

* \[ \] Pastikan file `.env`, `.env.local`, dan `.env.production` terdaftar di `.gitignore` dan tidak ada kredensial yang tersimpan di riwayat kode.
* \[ \] Seluruh variabel rahasia disuntikkan melalui *Secret Manager* platform produksi berdasarkan `.env.example`: `NODE_ENV`, `DATABASE_URL`, `APP_URL`, `JWT_SECRET`, `REDIS_URL`, `STORAGE_DRIVER=r2`, `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL`.

---

## 2. Database, Migrasi & Backup

* \[ \] **Gunakan Migrasi Formal:** Di lingkungan produksi **DILARANG** menggunakan `npx prisma db push`. Wajib menggunakan:

  ```bash
  npx prisma migrate deploy
  ```
* \[ \] **Singleton Prisma Terkendali:** Tidak ada import `@prisma/client` atau `new PrismaClient()` di luar `src/libs/prisma.ts`, `repo/`, dan `builder/` (memastikan *soft delete* otomatis dan audit `createdBy`/`updatedBy`/`deletedBy` tetap aktif).
* \[ \] **Connection Pooling:** Pastikan `DATABASE_URL` menggunakan *connection pooler* yang sesuai untuk beban produksi (mis. PgBouncer / Supabase / Neon pooler).
* \[ \] **Automated Backup & Uji Restore:** Jadwalkan backup harian otomatis PostgreSQL dan uji minimal 1 kali proses *restore* ke lingkungan terpisah sebelum Go-Live.
* \[ \] **Seeding Produksi Aman:** Pastikan `prisma/seed.ts` bersifat idempoten dan akun `ADMIN` awal langsung diubah kata sandinya segera setelah login pertama.

---

## 3. Kualitas Kode & Arsitektur Gate (CI Pre-Flight)

Seluruh perintah berikut wajib lulus **0 error** di branch rilis (`main`):

```bash
npx prisma generate
npx biome check src
npm run test
npm run build
```

* \[ \] **Zero Open Critical Issues:** Isu berstatus Open pada `KNOWN_ISSUES.md` (KI-004 TypeScript `Role`, KI-005 Biome/Lint, KI-007 `/api/auth/change-password`) wajib sudah berstatus `Resolved`.
* \[ \] **Kepatuhan Arsitektur:**
  * Seluruh `src/app/api/**/route.ts` sederhana dan hanya memanggil `build<Module>Controller()` dari `_factory.ts`.
  * Tidak ada `fetch()` langsung di dalam `src/sections/*/atoms`, `molecules`, maupun `organisms` (wajib lewat `use<Module>Api.ts`).
  * Tidak ada `interface`/`type` DTO lokal di dalam `use<Module>Api.ts` (wajib diimpor dari `domain/dto/`).
* \[ \] **Audit Dependensi:** Jalankan `npm audit --omit=dev` dan pastikan tidak ada kerentanan berlevel `high` atau `critical` yang dapat dieksploitasi tanpa mitigasi.

---

## 4. Performa, Media & Kesiapan UI Publik (RWD)

* \[ \] **Aset Gambar Teroptimasi:** Seluruh aset besar di `public/assets/images/` sudah berformat `.webp` dan tidak ada file mentah > 1 MB yang memperlambat LCP.
* \[ \] **Uji Responsivitas (RWD):** Verifikasi tampilan `/` (termasuk Hero Carousel), `/vehicle`, `/vehicle/[slug]`, `/destination`, dan `/login` di viewport mobile (`375px`), tablet (`768px`), dan desktop (`1280px+`) tanpa *horizontal overflow* atau elemen terpotong.
* \[ \] **SEO & Domain Produksi:** Pastikan `APP_URL`, metadata halaman, `robots.txt`, dan `sitemap.xml` mengarah ke domain produksi resmi (bukan `localhost`).

---

## 5. Observability, Smoke Test & Rollback Plan

### 5.1 Monitoring & Logging

* \[ \] Aktifkan *error tracking* (mis. Sentry) dan *uptime monitoring* untuk domain publik serta endpoint health check.
* \[ \] Pastikan log server produksi bersifat terstruktur tanpa mencetak data sensitif (password, JWT, token reset, atau nomor dokumen KYC).

### 5.2 Smoke Test Wajib Pasca-Deploy

Segera setelah aplikasi aktif di domain produksi, lakukan pengujian nyata:

1. Akses `/` (Hero Carousel berjalan mulus) dan `/vehicle` (filter & pencarian bekerja).
2. Coba akses `/dashboard` tanpa login → wajib diarahkan ke `/login`.
3. Login sebagai `CUSTOMER` → buat 1 reservasi uji di `/vehicle/[slug]` → pastikan kode booking tersimpan dan harga dihitung di server.
4. Uji unggah & akses dokumen KYC di `/dashboard/profile` → pastikan tidak bisa diakses tanpa sesi/oleh user lain.
5. Login sebagai `ADMIN` → verifikasi akses `/dashboard/vehicles`, `/dashboard/destinations`, `/dashboard/settings`, dan `/dashboard/bookings`.

### 5.3 Rencana Rollback

* \[ \] Simpan *tag* rilis / image Docker versi sebelumnya sebelum melakukan deploy baru.
* \[ \] Jika ditemukan bug keamanan atau error 5xx kritis pada *smoke test*, segera lakukan **rollback** ke build sebelumnya dalam < 5 menit dan hentikan mutasi database baru hingga investigasi selesai.