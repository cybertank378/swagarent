-- AlterTable
ALTER TABLE "site_settings"
ADD COLUMN IF NOT EXISTS "siteUrl" TEXT NOT NULL DEFAULT 'https://swagarent.id',
ADD COLUMN IF NOT EXISTS "seoTitle" TEXT NOT NULL DEFAULT 'Swaga Rent - Rental Mobil Jabodetabek',
ADD COLUMN IF NOT EXISTS "seoTitleTemplate" TEXT NOT NULL DEFAULT '%s | Swaga Rent',
ADD COLUMN IF NOT EXISTS "seoDescription" TEXT NOT NULL DEFAULT 'Swaga Rent adalah platform rental mobil terpercaya di Jabodetabek dengan layanan sewa kendaraan harian, mingguan, hingga bulanan. Proses cepat, armada lengkap, harga transparan, dan dukungan customer service profesional.',
ADD COLUMN IF NOT EXISTS "seoKeywords" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
ADD COLUMN IF NOT EXISTS "ogImage" TEXT NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS "twitterHandle" TEXT NOT NULL DEFAULT '@swagarent',
ADD COLUMN IF NOT EXISTS "googleSiteVerification" TEXT NOT NULL DEFAULT '',
ADD COLUMN IF NOT EXISTS "robotsIndex" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS "robotsFollow" BOOLEAN NOT NULL DEFAULT true;
