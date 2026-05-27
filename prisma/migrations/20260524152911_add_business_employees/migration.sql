-- CreateEnum
CREATE TYPE "BusinessEmployeeStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'ON_LEAVE', 'TERMINATED');

-- CreateTable
CREATE TABLE "BusinessEmployee" (
    "id" TEXT NOT NULL,
    "businessId" TEXT NOT NULL,
    "employeeCode" TEXT,
    "firstName" TEXT NOT NULL,
    "middleName" TEXT,
    "lastName" TEXT NOT NULL,
    "gender" "Gender" NOT NULL DEFAULT 'UNKNOWN',
    "dateOfBirth" TIMESTAMP(3),
    "age" INTEGER,
    "phone" TEXT,
    "email" TEXT,
    "designation" TEXT,
    "department" TEXT,
    "status" "BusinessEmployeeStatus" NOT NULL DEFAULT 'ACTIVE',
    "linkedPatientId" TEXT,
    "addedById" TEXT,
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "leftAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "BusinessEmployee_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "BusinessEmployee_businessId_idx" ON "BusinessEmployee"("businessId");

-- CreateIndex
CREATE INDEX "BusinessEmployee_status_idx" ON "BusinessEmployee"("status");

-- CreateIndex
CREATE INDEX "BusinessEmployee_linkedPatientId_idx" ON "BusinessEmployee"("linkedPatientId");

-- CreateIndex
CREATE INDEX "BusinessEmployee_phone_idx" ON "BusinessEmployee"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessEmployee_businessId_employeeCode_key" ON "BusinessEmployee"("businessId", "employeeCode");

-- AddForeignKey
ALTER TABLE "BusinessEmployee" ADD CONSTRAINT "BusinessEmployee_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "Business"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessEmployee" ADD CONSTRAINT "BusinessEmployee_linkedPatientId_fkey" FOREIGN KEY ("linkedPatientId") REFERENCES "Patient"("id") ON DELETE SET NULL ON UPDATE CASCADE;
