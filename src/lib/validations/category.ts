import { z } from "zod"

export const createCategorySchema = z.object({
  name: z.string().trim().min(2, "Enter a category name").max(80),
  type: z.enum(["CLINIC", "DIAGNOSTICS"], {
    message: "Select a category type",
  }),
  sortOrder: z.coerce
    .number()
    .int("Sort order must be a whole number")
    .min(0, "Sort order cannot be negative")
    .max(100_000, "Sort order is too large"),
})

export const updateCategorySchema = createCategorySchema.extend({
  id: z.string().min(1, "ID is required"),
  isActive: z.boolean().default(true),
})

export type CreateCategoryInput = z.infer<typeof createCategorySchema>
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>
