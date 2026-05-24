import { z } from "zod"

const phoneRegex = /^[6-9]\d{9}$/
const gstRegex = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/

export const businessCreateSchema = z.object({
  name: z
    .string()
    .min(2, "Business name must be at least 2 characters")
    .max(200, "Business name must be under 200 characters"),
  type: z.enum(["CORPORATE", "INSURANCE", "HOSPITAL", "CLINIC", "LAB", "OTHER"]),
  gstNumber: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || gstRegex.test(val),
      "GST number must be a valid 15-character GSTIN",
    ),
  contactPersonName: z
    .string()
    .max(100, "Contact name must be under 100 characters")
    .optional()
    .or(z.literal("")),
  contactPhone: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || phoneRegex.test(val),
      "Phone must be a valid 10-digit Indian number starting with 6–9",
    ),
  contactEmail: z
    .string()
    .email("Please enter a valid email")
    .max(100, "Email must be under 100 characters")
    .optional()
    .or(z.literal("")),
  billingAddress1: z
    .string()
    .max(200, "Address must be under 200 characters")
    .optional()
    .or(z.literal("")),
  billingAddress2: z
    .string()
    .max(200, "Address must be under 200 characters")
    .optional()
    .or(z.literal("")),
  city: z
    .string()
    .max(100, "City must be under 100 characters")
    .optional()
    .or(z.literal("")),
  state: z
    .string()
    .max(100, "State must be under 100 characters")
    .optional()
    .or(z.literal("")),
  postalCode: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^\d{6}$/.test(val), "Postal code must be a valid 6-digit number"),
  creditLimit: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => !val || !isNaN(Number(val)) && Number(val) >= 0,
      "Credit limit must be a non-negative number",
    ),
})

export type BusinessCreateInput = z.infer<typeof businessCreateSchema>

export function formatZodErrors(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.join(".")
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message
    }
  }
  return fieldErrors
}

export function scrollToFirstError() {
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>('[aria-invalid="true"]')
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" })
      el.focus()
    }
  })
}