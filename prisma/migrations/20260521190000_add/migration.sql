-- AlterTable
ALTER TABLE "OtpSession" ADD COLUMN     "otpHash" TEXT,
ADD COLUMN     "otpSalt" TEXT;
