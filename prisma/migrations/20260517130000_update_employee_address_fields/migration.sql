-- AlterTable: EmployeeAddress - drop houseNo, add pincode, add state
ALTER TABLE "EmployeeAddress" DROP COLUMN "houseNo";
ALTER TABLE "EmployeeAddress" ADD COLUMN "pincode" TEXT;
ALTER TABLE "EmployeeAddress" ADD COLUMN "state" TEXT;
