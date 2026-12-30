# Rencana Konsolidasi & Pembersihan Modul (`CONSOLIDATION_PLAN.md`)

Dokumen ini merangkum status pembersihan duplikasi, penyeragaman penamaan, dan migrasi penyimpanan pada repositori `cybertank378/swagarent` dengan mematuhi **Hexagonal Architecture (ADR-001)**, **zero `any`**, dan **tanpa barrel export baru (`index.ts`)**.

---

## Ringkasan Status Eksekusi

| Area | Kondisi Awal | Target *Single Source of Truth* | Status |
| :--- | :--- | :--- | :--- |
| **1. Utility Duplikat** | `src/core/utils/HttpResultHandler.ts` & `src/core/utils/http/HttpResultHandler.ts` | `src/core/utils/HttpResultHandler.ts` | **Done** |
| **2. Env Validation** | Pembacaan `process.env` tersebar | `src/core/env.ts` | **Done** |
| **3. Storage Media** | `LocalStorageService.ts` (disk lokal) | `R2StorageService.ts` (`StorageInterface` + presigned URL + `private/kyc/`) | **Done** |
| **4. Penamaan Folder** | `usecase/` vs `usecases/`, `organism/` vs `organisms/`, `atomic/` vs `atoms/` | `usecases/`, `organisms/`, `atoms/` | **Done** |
| **5. Komponen `Button.tsx`** | Tersebar di `sections/vehicle/atomic/`, `sections/destination/atomic/`, `shared/component/` | `src/shared-ui/components/Button.tsx` | **Done** |
| **6. Optimasi Aset** | 4 gambar > 1 MB di `public/assets/images/` | Format `.webp` terkompresi (-92,4%) | **Done** |
| **7. Seeding Prisma** | `prisma/data/` & `prisma/seeders/` | `prisma/seed/{data,lib,seeders}/` + `prisma/seed.ts` | **Done** |
| **8. Data Statis CMS** | Destinasi & profil perusahaan hardcoded | Modul `destination` & `settings` + `/api/destinations` & `/api/settings` | **Done** |
| **9. Auth Route Conflict** | Duplikat `(auth)/` vs `(public)/` | Seluruh auth flow di `src/app/(public)/` | **Done** |
