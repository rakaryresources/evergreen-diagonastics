import { z } from "zod"

export const createMedicineSchema = z.object({
  name: z.string().trim().min(2, "Enter a medicine name").max(120),
  description: z.string().trim().max(500).optional().default(""),
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .min(0, "Price cannot be negative")
    .max(10_000_000, "Price is too large"),
  stock: z.coerce
    .number()
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative")
    .max(1_000_000, "Stock is too large"),
  sortOrder: z.coerce
    .number()
    .int("Sort order must be a whole number")
    .min(0, "Sort order cannot be negative")
    .max(100_000, "Sort order is too large"),
})

export const updateMedicineSchema = createMedicineSchema.extend({
  id: z.string().min(1, "ID is required"),
  isActive: z.boolean().default(true),
})

export type CreateMedicineInput = z.infer<typeof createMedicineSchema>
export type UpdateMedicineInput = z.infer<typeof updateMedicineSchema>
