import { z } from "zod"

export const createTestSchema = z.object({
  name: z.string().trim().min(2, "Enter a test name").max(120),
  category: z.string().trim().min(2, "Enter a category").max(80),
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .min(0, "Price cannot be negative")
    .max(10_000_000, "Price is too large"),
  details: z.string().trim().min(3, "Enter test details").max(500),
  sortOrder: z.coerce
    .number()
    .int("Sort order must be a whole number")
    .min(0, "Sort order cannot be negative")
    .max(100_000, "Sort order is too large"),
})

export const updateTestSchema = createTestSchema.extend({
  id: z.string().min(1, "ID is required"),
  isActive: z.boolean().default(true),
})

export type CreateTestInput = z.infer<typeof createTestSchema>
export type UpdateTestInput = z.infer<typeof updateTestSchema>
