-- Add a dedicated numeric price so admin-created tests can be rendered safely.
ALTER TABLE "Test" ADD COLUMN "price" INTEGER NOT NULL DEFAULT 0;

-- Preserve prices from the original seed rows (for example, "Price Rs. 1,500.").
UPDATE "Test"
SET "price" = COALESCE(
  NULLIF(regexp_replace("details", '[^0-9]', '', 'g'), '')::INTEGER,
  0
);
