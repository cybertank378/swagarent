# TECHNICAL_DEBT — Utang Teknis & Duplikasi Kode

## Sudah Diselesaikan
1. ~~**Duplikasi File Utility `HttpResultHandler.ts`:**~~ **Resolved** — dikonsolidasikan ke `src/core/utils/HttpResultHandler.ts`.
2. ~~**Ketidakkonsistenan Penamaan Folder:**~~ **Resolved** — diseragamkan ke `usecases/`, `organisms/`, dan `atoms/`.
3. ~~**Penyimpanan Media Lokal:**~~ **Resolved** — `R2StorageService.ts` (Cloudflare R2 / S3 + presigned URL + prefix privat `private/kyc/`) dan `createStorageService()` sudah tersedia; `LocalStorageService.ts` hanya fallback dev.
4. ~~**Duplikasi Komponen `Button.tsx`:**~~ **Resolved** — dikonsolidasikan ke `src/shared-ui/components/Button.tsx` dan file duplikat di `sections/*/atoms/` telah dihapus.
5. ~~**Aset Gambar Besar (> 1 MB):**~~ **Resolved** — 4 gambar besar dikonversi ke `.webp` (12,30 MB → 0,93 MB, -92,4%).
6. ~~**Ketidaksinkronan Schema Prisma vs Modul Lama (`KI-004`):**~~ **Resolved** — `Role` di `src/libs/enums.ts` diubah menjadi const object + union type dan mapper `auth`/`vehicle` diselaraskan dengan `prisma/schema.prisma`.
7. ~~**Error Biome Bawaan di File Lama (`KI-005`):**~~ **Resolved** — `tailwindDirectives: true` diaktifkan di `biome.json` dan seluruh error Biome diselesaikan (`0 error`).
8. ~~**Endpoint Backend `/api/auth/change-password` (`KI-007`):**~~ **Resolved** — `ChangePasswordUseCase`, `AuthController.changePassword`, dan `src/app/api/auth/change-password/route.ts` sudah aktif.
9. ~~**Read-only DI di `getVehicle.ts` & `getVehicles.ts`:**~~ **Resolved** — diperbarui menggunakan `createStorageService()`.
10. ~~**Warning Build `/_next/image` & Edge Runtime OG:**~~ **Resolved** — custom `Cache-Control` `/_next/image` dihapus dari `next.config.ts` dan `runtime = "edge"` dihapus dari `opengraph-image.tsx`.
11. ~~**Rate Limiting Endpoint Sensitif:**~~ **Resolved** — `src/security/rateLimiter.ts` terpasang pada `src/proxy.ts` untuk `POST` auth & booking (HTTP `429` + `Retry-After`).
12. ~~**Migrasi Formal Prisma (`KI-006`):**~~ **Resolved** — baseline migration `prisma/migrations/20261230235000_baseline_schema/migration.sql` dibuat dari `prisma/schema.prisma`.

## Catatan Operasional Produksi (Manual)
1. **Kredensial Cloudflare R2:** Isi variabel `STORAGE_DRIVER=r2`, `R2_ENDPOINT`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, dan `R2_PUBLIC_URL` di environment produksi.
2. **Baseline Migration pada DB yang Sudah Ada:** Jalankan `npx prisma migrate resolve --applied 20261230235000_baseline_schema` sebelum `npx prisma migrate deploy` pada database yang sebelumnya memakai `db push`.
3. **Model Legacy `Rental` & `Destination`:** Masih dipertahankan di `prisma/schema.prisma` untuk kompatibilitas data lama; modul aktif menggunakan `Booking` & `TourDestination`.
