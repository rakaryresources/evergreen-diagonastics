-- Add dedicated numeric fee and hospital columns so admin-created doctors render on /doctors.
ALTER TABLE "Doctor" ADD COLUMN "fee" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Doctor" ADD COLUMN "hospital" TEXT NOT NULL DEFAULT '';

-- Backfill fee and hospital from the existing seed rows' description and experience.
-- experience held the hospital string; description held "Consultation fee Rs. X. Available at Y."
UPDATE "Doctor"
SET "fee" = COALESCE(
  NULLIF(regexp_replace("description", '[^0-9]', '', 'g'), '')::INTEGER,
  0
);

UPDATE "Doctor"
SET "hospital" = "experience";