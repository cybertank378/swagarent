# Engineering Standards, Security & Workflow Rules (`RULES.md`)

## 1. Standar Kode TypeScript & Biome
- **Zero `any`:** Dilarang menggunakan `any`. Gunakan `unknown` + validasi Zod atau type guard.
- **No Barrel Exports Baru:** Hindari membuat `index.ts` khusus re-export.
- **Biome Check Wajib Lulus:** Jalankan `npx biome check src` sebelum setiap commit.

## 2. Standar Arsitektur Next.js & Hexagonal
- **Batas Layer:** Folder `domain/` tidak boleh mengimpor `next/*`, Prisma Client, atau SDK storage eksternal.
- **Validasi Boundary:** Semua input dari `NextRequest`, `FormData`, dan form UI wajib divalidasi dengan skema **Zod**.
- **Storage Abstraction:** Semua upload file wajib melalui `StorageInterface` (`R2StorageService` / `LocalStorageService`), bukan menulis langsung ke `public/`.

## 3. Aturan Keamanan (OWASP)
- **Access Control:** Semua route `/admin/*`, `/dashboard/*`, serta endpoint mutasi (`POST`, `PUT`, `PATCH`, `DELETE`) wajib memverifikasi sesi JWT dan peran (`ADMIN` / `CUSTOMER`).
- **Cookie Sesi:** Wajib menggunakan `HttpOnly; SameSite=Lax` dan `Secure` saat `NODE_ENV=production`.
- **Upload File:** Validasi MIME type (`image/jpeg`, `image/png`, `image/webp`) dan ukuran maksimal file. Dokumen privat (KTP/SIM) wajib diakses via *presigned URL*.
- **Anti-Hardcoded Secrets:** Dilarang meng-commit `.env`, API key R2, atau secret JWT ke Git.

## 4. Konvensi Git
- Gunakan format **Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `ci:`.
