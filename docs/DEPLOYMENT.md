# Deployment, Infrastructure & Operations Guide (`DEPLOYMENT.md`)

## 1. Environment Variables (`.env.example`)
Gunakan template berikut saat menyiapkan `.env` di server produksi (jangan pernah meng-commit nilai rahasia ke Git):

```env
# --- Core & Database ---
NODE_ENV=production
DATABASE_URL="postgresql://<db_user>:<db_password>@<db_host>:5432/<db_name>?schema=public"

# --- URL & Security ---
APP_URL="https://<domain-swagarent>"
JWT_SECRET="ganti-dengan-minimal-32-karakter-acak-kuat"

# --- Redis Cache ---
REDIS_URL="redis://<redis_host>:6379"

# --- Storage (Cloudflare R2 / S3 / Local) ---
STORAGE_DRIVER="r2"
R2_ENDPOINT="https://<cloudflare-r2-account-id>.r2.cloudflarestorage.com"
R2_ACCESS_KEY_ID="<r2-access-key-id>"
R2_SECRET_ACCESS_KEY="<r2-secret-access-key>"
R2_BUCKET_NAME="swagarent-media"
R2_PUBLIC_URL="https://<pub-id>.r2.dev"
```

## 2. Alur Build & Migrasi Produksi
```bash
# 1. Install dependencies
npm ci

# 2. Generate Prisma Client & jalankan migrasi
npx prisma generate
npx prisma migrate deploy

# 3. (Opsional, instalasi pertama) Seed data awal kendaraan
npx prisma db seed

# 4. Verifikasi kualitas kode & build
npx biome check src
npm run build
```
