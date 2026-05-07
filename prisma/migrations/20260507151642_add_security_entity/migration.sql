-- AlterTable
ALTER TABLE "users" ADD COLUMN     "failedAttempts" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "lockUntil" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "users_isActive_idx" ON "users"("isActive");
