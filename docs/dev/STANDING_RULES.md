# STANDING_RULES — Aturan Keamanan Wajib (OWASP & Best Practices)

1. **Access Control & Proteksi Route:** Semua route `/dashboard/*`, `/admin/*`, serta endpoint mutasi (`POST`, `PUT`, `PATCH`, `DELETE`) pada `/api/vehicle/*`, `/api/cms/*`, dan `/api/booking/*` wajib memverifikasi sesi JWT dan peran pengguna (`ADMIN` / `CUSTOMER`).
2. **Keamanan Sesi & Cookie:** Cookie sesi wajib menggunakan atribut `HttpOnly; Secure` (saat produksi); `SameSite=Lax`.
3. **Validasi Upload Media:** Batasi tipe MIME (`image/jpeg`, `image/png`, `image/webp`) dan ukuran maksimal file sebelum diunggah ke Cloudflare R2 / S3.
4. **Dokumen Privat (KTP / SIM):** Dokumen identitas penyewa wajib disimpan pada *private bucket* / prefix privat dan hanya boleh diakses melalui *presigned URL* berbatas waktu oleh pemilik dokumen atau `ADMIN`.
5. **Anti-Hardcoded Secrets:** Dilarang meng-commit `.env`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `JWT_SECRET`, atau kredensial database ke Git.
6. **Sanitasi Konten CMS:** Konten HTML/rich-text dari CMS wajib disanitasi sebelum dirender untuk mencegah XSS.
