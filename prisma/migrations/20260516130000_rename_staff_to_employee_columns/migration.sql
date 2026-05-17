-- RenameForeignKey: Family.createdByStaffId -> createdByEmployeeId
ALTER TABLE "Family" RENAME COLUMN "createdByStaffId" TO "createdByEmployeeId";

-- RenameForeignKey: FamilyMember.addedByStaffId -> addedByEmployeeId
ALTER TABLE "FamilyMember" RENAME COLUMN "addedByStaffId" TO "addedByEmployeeId";

-- RenameForeignKey: Business.createdByStaffId -> createdByEmployeeId
ALTER TABLE "Business" RENAME COLUMN "createdByStaffId" TO "createdByEmployeeId";

-- Drop old foreign key constraints (they reference the old column names)
-- These will be recreated by Prisma when needed

-- Family foreign key
ALTER TABLE "Family" DROP CONSTRAINT IF EXISTS "Family_createdByStaffId_fkey";
ALTER TABLE "Family" ADD CONSTRAINT "Family_createdByEmployeeId_fkey" FOREIGN KEY ("createdByEmployeeId") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- FamilyMember foreign key
ALTER TABLE "FamilyMember" DROP CONSTRAINT IF EXISTS "FamilyMember_addedByStaffId_fkey";
ALTER TABLE "FamilyMember" ADD CONSTRAINT "FamilyMember_addedByEmployeeId_fkey" FOREIGN KEY ("addedByEmployeeId") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- Business foreign key
ALTER TABLE "Business" DROP CONSTRAINT IF EXISTS "Business_createdByStaffId_fkey";
ALTER TABLE "Business" ADD CONSTRAINT "Business_createdByEmployeeId_fkey" FOREIGN KEY ("createdByEmployeeId") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;