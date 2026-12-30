# Project Roadmap & Delivery Phases (`PHASES.md`)

| Fase | Fokus Utama | Status | Catatan Implementasi |
| :--- | :--- | :--- | :--- |
| **Fase 1** | Cleanup, Env, Struktur, Storage R2 & Optimasi Aset | Done | Konsolidasi `HttpResultHandler.ts`, `src/core/env.ts`, penyeragaman `usecases/`/`organisms/`/`atoms/`, `src/shared-ui/`, `R2StorageService.ts` + presigned URL + `/api/files/[documentId]`, `.env.example`, konversi WebP (-92,4%), dan `prisma/seed/`. |
| **Fase 2** | Keamanan, RBAC & Autentikasi UI | Done | Modul `src/security/`, cookie `HttpOnly; SameSite=Lax; Secure`, `src/proxy.ts` (headers + RBAC), serta 6 halaman auth flow di `src/app/(public)/`. |
| **Fase 3** | Manajemen Konten (CMS) & Dashboard Terproteksi | Done | `src/app/(protected)/dashboard/` (`AdminDashboard`, `CustomerDashboard`, `vehicles/*`, `destinations/*`, `settings`), modul `destination`/`settings`, `sanitizeHtml.ts`, dan API `/api/destinations/` & `/api/settings/`. |
| **Fase 4** | Modul Booking, Payment & Portal Customer | Done (code) | Model `Booking` & `Payment`, modul `src/modules/booking/`, API `/api/booking/*`, `VehicleBookingForm` di `/vehicle/[slug]` → WA, `/dashboard/bookings/*`, dan `/dashboard/profile` (KYC privat). Pending: jalankan `prisma migrate dev` pada PostgreSQL live & selesaikan `KI-004`/`KI-005`. |
