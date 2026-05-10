import { z } from "zod"

const phoneRegex = /^[6-9]\d{9}$/
const ifscRegex = /^[A-Z]{4}0[A-Z0-9]{6}$/
const bloodGroupRegex = /^(A|B|AB|O)[+-]$/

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
  bloodGroup: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || bloodGroupRegex.test(val), "Blood group must be a valid group like A+, B-, O+, etc."),

  city: z.string().max(100, "City must be under 100 characters").optional().or(z.literal("")),
  address: z.string().max(200, "Address must be under 200 characters").optional().or(z.literal("")),
  houseNo: z.string().max(30, "House number must be under 30 characters").optional().or(z.literal("")),
  whatsappNo: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^\d{10}$/.test(val), "WhatsApp must be a valid 10-digit number"),

  basicSalary: z
    .union([z.string(), z.number()])
    .optional()
    .refine(
      (val) => val === undefined || val === "" || (Number(val) >= 0 && !isNaN(Number(val))),
      "Salary must be a positive number",
    ),
  directAllowance: z
    .union([z.string(), z.number()])
    .optional()
    .refine(
      (val) => val === undefined || val === "" || (Number(val) >= 0 && !isNaN(Number(val))),
      "Allowance must be a positive number",
    ),
  travellingAllowance: z
    .union([z.string(), z.number()])
    .optional()
    .refine(
      (val) => val === undefined || val === "" || (Number(val) >= 0 && !isNaN(Number(val))),
      "Allowance must be a positive number",
    ),

  esiNo: z.string().max(30, "ESI number must be under 30 characters").optional().or(z.literal("")),
  pfNo: z.string().max(30, "PF number must be under 30 characters").optional().or(z.literal("")),
  mediclaimNo: z.string().max(30, "Mediclaim number must be under 30 characters").optional().or(z.literal("")),
  otherBenefits: z.string().max(200, "Benefits must be under 200 characters").optional().or(z.literal("")),

  paymentMode: z.enum(["", "CASH", "BANK"]).optional(),
  bankName: z.string().max(100, "Bank name must be under 100 characters").optional().or(z.literal("")),
  accountNumber: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || /^\d{9,18}$/.test(val), "Account number must be 9–18 digits"),
  ifscCode: z
    .string()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || ifscRegex.test(val), "IFSC must be a valid code like SBIN0001234"),

  offerLetter: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  joiningLetter: z.string().url("Must be a valid URL").optional().or(z.literal("")),
  experienceLetter: z.string().url("Must be a valid URL").optional().or(z.literal("")),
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
