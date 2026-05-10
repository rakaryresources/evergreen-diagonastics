/*
  Warnings:

  - You are about to drop the column `experienceLetter` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `joiningLetter` on the `Employee` table. All the data in the column will be lost.
  - You are about to drop the column `offerLetter` on the `Employee` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Employee" DROP COLUMN "experienceLetter",
DROP COLUMN "joiningLetter",
DROP COLUMN "offerLetter",
ADD COLUMN     "age" INTEGER;

-- CreateTable
CREATE TABLE "EmployeeDocument" (
    "id" TEXT NOT NULL,
    "employeeId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "url" TEXT,

    CONSTRAINT "EmployeeDocument_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "EmployeeDocument_employeeId_idx" ON "EmployeeDocument"("employeeId");

-- AddForeignKey
ALTER TABLE "EmployeeDocument" ADD CONSTRAINT "EmployeeDocument_employeeId_fkey" FOREIGN KEY ("employeeId") REFERENCES "Employee"("id") ON DELETE CASCADE ON UPDATE CASCADE;
