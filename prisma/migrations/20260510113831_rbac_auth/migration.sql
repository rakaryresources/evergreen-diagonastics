-- CreateEnum
CREATE TYPE "Role" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE', 'B2B', 'CUSTOMER');

-- CreateEnum
CREATE TYPE "AuthMethod" AS ENUM ('EMAIL_PASSWORD', 'PHONE_OTP');

-- AlterTable
ALTER TABLE "Business" ADD COLUMN     "userId" TEXT;

-- CreateIndex
CREATE INDEX "Business_userId_idx" ON "Business"("userId");
