# CODING_RULES — Standar Rekayasa & Workflow

## 1. TypeScript & Biome
- **Zero `any`:** Gunakan `unknown` + validasi Zod atau type guard.
- **No Barrel Exports Baru:** Hindari membuat `index.ts` khusus re-export agar *tree-shaking* dan batas dependensi tetap bersih.
- **Biome Wajib Lulus:** Jalankan `npx biome check src` sebelum commit.

## 2. Arsitektur Next.js & Batas Layer Hexagonal
- **Batas Layer:** Folder `domain/` tidak boleh mengimpor `next/*`, Prisma Client, atau SDK storage eksternal.
- **Validasi Boundary:** Semua input dari `NextRequest`, `FormData`, dan form UI wajib divalidasi dengan **Zod** di layer `infrastructure/validators/`.
- **Storage Pattern:** Semua upload file (banner armada, galeri, foto destinasi, dokumen penyewa) wajib melalui `UploadFileUseCase` dan `StorageInterface`, bukan menulis langsung ke `public/uploads/`.

## 3. Konvensi Penamaan Folder
- Seragamkan penggunaan **`organisms/`** (jamak) di `src/sections/` (hindari mencampur `organism/` dan `organisms/`).
- Seragamkan penggunaan **`usecases/`** (jamak) di `src/modules/` (hindari mencampur `usecase/` dan `usecases/`).

## 4. Konvensi Git
- Gunakan **Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `ci:`.
