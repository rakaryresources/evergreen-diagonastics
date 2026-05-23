import { z } from "zod"

const phoneRegex = /^[6-9]\d{9}$/

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const

export const employeeCreateSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),
  middleName: z
    .string()
    .max(50, "Middle name must be under 50 characters")
    .optional()
    .or(z.literal("")),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z
    .string()
    .email("Please enter a valid email")
    .max(100, "Email must be under 100 characters"),
  phone: z
    .string()
    .regex(phoneRegex, "Phone must be a valid 10-digit Indian number starting with 6–9"),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNKNOWN"]),
  title: z.string().max(20, "Title must be under 20 characters").optional().or(z.literal("")),
  dateOfBirth: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true
        const d = new Date(val)
        return !isNaN(d.getTime()) && d <= new Date()
      },
      "Date of birth must be a valid date in the past",
    ),
  bloodGroup: z.enum([...BLOOD_GROUPS, ""]).optional().or(z.literal("")),

  pincode: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^\d{6}$/.test(val), "Pincode must be a valid 6-digit number"),
  city: z.string().max(100, "City must be under 100 characters").optional().or(z.literal("")),
  state: z.string().max(100, "State must be under 100 characters").optional().or(z.literal("")),
  address: z.string().max(200, "Address must be under 200 characters").optional().or(z.literal("")),
  })

export const employeeUpdateSchema = z.object({
  title: z.string().max(20, "Title must be under 20 characters").optional().or(z.literal("")),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes"),
  middleName: z
    .string()
    .max(50, "Middle name must be under 50 characters")
    .optional()
    .or(z.literal("")),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes"),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNKNOWN"]),
  dateOfBirth: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true
        const d = new Date(val)
        return !isNaN(d.getTime()) && d <= new Date()
      },
      "Date of birth must be a valid date in the past",
    ),
  bloodGroup: z.enum([...BLOOD_GROUPS, ""]).optional().or(z.literal("")),

  pincode: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^\d{6}$/.test(val), "Pincode must be a valid 6-digit number"),
  city: z.string().max(100, "City must be under 100 characters").optional().or(z.literal("")),
  state: z.string().max(100, "State must be under 100 characters").optional().or(z.literal("")),
  address: z.string().max(200, "Address must be under 200 characters").optional().or(z.literal("")),
})

export type EmployeeCreateInput = z.infer<typeof employeeCreateSchema>
export type EmployeeUpdateInput = z.infer<typeof employeeUpdateSchema>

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
