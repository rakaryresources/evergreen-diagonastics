import { z } from "zod"

export const createDoctorSchema = z.object({
  name: z.string().trim().min(2, "Enter a doctor name").max(120),
  specialty: z.string().trim().min(2, "Enter a specialty").max(80),
  experience: z.string().trim().min(1, "Enter experience").max(80),
  hospital: z.string().trim().min(1, "Enter a hospital").max(120),
  fee: z.coerce
    .number()
    .int("Fee must be a whole number")
    .min(0, "Fee cannot be negative")
    .max(1_000_000, "Fee is too large"),
  description: z.string().trim().min(3, "Enter a description").max(500),
  // Cloudinary public id (e.g. "evergreen/doctors/dr-jane-doe-1719...") or empty.
  image: z
    .string()
    .trim()
    .max(300, "Image identifier is too long")
    .optional()
    .or(z.literal("")),
  sortOrder: z.coerce
    .number()
    .int("Sort order must be a whole number")
    .min(0, "Sort order cannot be negative")
    .max(100_000, "Sort order is too large"),
})

export const updateDoctorSchema = createDoctorSchema.extend({
  id: z.string().min(1, "ID is required"),
  isActive: z.boolean().default(true),
})

export type CreateDoctorInput = z.infer<typeof createDoctorSchema>
export type UpdateDoctorInput = z.infer<typeof updateDoctorSchema>