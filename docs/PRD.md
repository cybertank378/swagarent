# Product Requirements Document (PRD)
## Swagarent — Platform Rental Mobil & CMS (`cybertank378/swagarent`)

## 1. Latar Belakang & Visi Produk
**Swagarent** adalah website rental mobil berbasis Next.js App Router yang dikembangkan dari katalog publik statis menjadi sistem operasional rental mobil *end-to-end* yang mencakup **Manajemen Konten (CMS)**, **penyimpanan media cloud (Cloudflare R2 / S3)**, **autentikasi & otorisasi berbasis peran**, serta **sistem pemesanan (booking) terintegrasi**.

## 2. Target Pengguna & Peran (RBAC)

| Peran | Deskripsi | Ruang Lingkup Akses |
| :--- | :--- | :--- |
| **ADMIN** | Administrator operasional & pemilik rental | Akses penuh CMS armada, destinasi, booking, verifikasi penyewa, pengaturan situs, & laporan |
| **CUSTOMER** | Penyewa kendaraan terdaftar | Melihat katalog, melakukan pemesanan, unggah dokumen verifikasi (KTP/SIM), & riwayat booking |

## 3. Kebutuhan Fungsional Utama

### FR-01: Autentikasi & Manajemen Sesi
- Login, registrasi, verifikasi email, lupa/reset password, dan refresh token via `/api/auth/*` dan `useAuthApi.ts`.
- Proteksi route `/admin/*` khusus peran `ADMIN` dan `/dashboard/*` untuk pengguna terautentikasi.

### FR-02: Manajemen Armada & CMS
- CRUD armada kendaraan, galeri foto, FAQ, syarat & ketentuan (`term`), serta `excluded` melalui `/admin/vehicles`.
- Manajemen konten destinasi wisata (`/admin/destinations`) dan pengaturan perusahaan/kontak WhatsApp (`/admin/settings`).

### FR-03: Cloud Media Storage (Cloudflare R2 / S3)
- Seluruh upload gambar (banner, galeri, foto destinasi) dan dokumen privat (KTP/SIM) dialihkan dari disk lokal (`LocalStorageService.ts`) ke Cloudflare R2 / S3 melalui `StorageInterface`.

### FR-04: Pemesanan (Booking) & Konfirmasi WhatsApp
- Formulir pemesanan di `/vehicle/[slug]` melakukan pengecekan bentrok jadwal (*date overlap*), kalkulasi total harga di server, penyimpanan ke database (`PENDING`), lalu menghasilkan pesan konfirmasi WhatsApp (`sendWhatsAppMessage.ts`) dengan kode booking.
- Panel `/admin/bookings` untuk menyetujui dan mengubah status booking (`CONFIRMED`, `ONGOING`, `COMPLETED`, `CANCELLED`).

## 4. Kebutuhan Non-Fungsional (NFR)
- **Keamanan:** Validasi Zod di seluruh boundary, cookie `HttpOnly; SameSite=Lax; Secure` (produksi), validasi tipe MIME & ukuran file upload, dan *private bucket* untuk dokumen KTP/SIM.
- **Performa:** Caching katalog dengan Redis (`src/libs/redis.ts`) dan optimasi aset gambar ke `.webp`.
