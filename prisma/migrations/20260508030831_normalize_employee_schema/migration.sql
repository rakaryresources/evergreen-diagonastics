/*
  Warnings:

  - You are about to drop the column `accountNumber` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `bankName` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `basicSalary` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `city` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `directAllowance` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `esiNo` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `houseNo` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `ifscCode` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `mediclaimNo` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `otherBenefits` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `paymentMode` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `pfNo` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `travellingAllowance` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `whatsappNo` on the `Employee` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "accountNumber",
DROP COLUMN "address",
DROP COLUMN "bankName",
DROP COLUMN "basicSalary",
DROP COLUMN "city",
DROP COLUMN "directAllowance",
DROP COLUMN "esiNo",
DROP COLUMN "houseNo",
DROP COLUMN "ifscCode",
DROP COLUMN "mediclaimNo",
DROP COLUMN "otherBenefits",
DROP COLUMN "paymentMode",
DROP COLUMN "pfNo",
DROP COLUMN "travellingAllowance",
DROP COLUMN "whatsappNo";

-- CreateTable
CREATE TABLE "EmployeeAddress" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "city" TEXT,
    "address" TEXT,
    "houseNo" TEXT,
    "whatsappNo" TEXT,

    CONSTRAINT "EmployeeAddress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EmployeeCompensation" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "basicSalary" DECIMAL(12,2),
    "directAllowance" DECIMAL(12,2),
    "travellingAllowance" DECIMAL(12,2),
    "esiNo" TEXT,
    "pfNo" TEXT,
    "mediclaimNo" TEXT,
    "otherBenefits" TEXT,
    "paymentMode" "PaymentMode",
    "bankName" TEXT,
    "accountNumber" TEXT,
    "ifscCode" TEXT,

    CONSTRAINT "EmployeeCompensation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeAddress_employeeId_key" ON "EmployeeAddress"("employeeId");

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeCompensation_employeeId_key" ON "EmployeeCompensation"("employeeId");

-- AddForeignKey
ALTER TABLE "EmployeeAddress" ADD CONSTRAINT "EmployeeAddress_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmployeeCompensation" ADD CONSTRAINT "EmployeeCompensation_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;
