-- CreateEnum
CREATE TYPE "CategoryType" AS ENUM ('CLINIC', 'DIAGNOSTICS');

-- CreateTable
CREATE TABLE "TestCategory" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "CategoryType" NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TestCategory_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TestCategory_name_key" ON "TestCategory"("name");

-- CreateIndex
CREATE INDEX "TestCategory_type_idx" ON "TestCategory"("type");

-- CreateIndex
CREATE INDEX "TestCategory_isActive_idx" ON "TestCategory"("isActive");

-- CreateIndex
CREATE INDEX "TestCategory_sortOrder_idx" ON "TestCategory"("sortOrder");
