# MODULE_MAP — Peta Modul Domain (`src/modules/`) & Target Route

## 1. Modul Saat Ini & Rencana Pengembangan
| Kategori | Modul | Status | Catatan |
| :--- | :--- | :--- | :--- |
| **Core & Security** | `auth` | Aktif | Login, register, refresh token, verify email, forgot/reset password, `CustomerProfileEntity` |
| **Katalog Armada** | `vehicle` | Aktif | Vehicle, Gallery, FAQ, Term, Excluded (backend & API sudah lengkap) |
| **Storage Media** | `src/shared/storage` | Perlu Upgrade | Tambahkan `R2StorageService.ts` (Cloudflare R2 / S3) mendampingi `LocalStorageService.ts` |
| **Manajemen Konten** | `cms` / `destination` | Target Baru | Pindahkan data statis `sections/destination/` & teks landing page ke database |
| **Transaksi** | `booking` | Target Baru | Cek bentrok jadwal, kalkulasi harga (lepas kunci/supir), status sewa |

## 2. Target Struktur Route (`src/app/`)
- `(public)/` — `/`, `/vehicle`, `/vehicle/[slug]`, `/destination`, `/contact` (sudah ada)
- `(auth)/` — `/login`, `/register`, `/forgot-password`, `/reset-password` (perlu dibuat UI-nya)
- `(admin)/admin/` — `/admin` (ringkasan), `/admin/vehicles` (CRUD armada + galeri + FAQ + terms), `/admin/destinations` (CRUD destinasi), `/admin/bookings` (manajemen reservasi), `/admin/settings` (pengaturan perusahaan & kontak WA)
- `(customer)/dashboard/` — Riwayat sewa, status verifikasi profil, invoice
