import { z } from "zod"

export const businessEmployeeCreateSchema = z.object({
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
  email: z
    .string()
    .email("Please enter a valid email")
    .max(100, "Email must be under 100 characters")
    .optional()
    .or(z.literal("")),
  employeeCode: z
    .string()
    .max(50, "Employee code must be under 50 characters")
    .optional()
    .or(z.literal("")),
  designation: z
    .string()
    .max(100, "Designation must be under 100 characters")
    .optional()
    .or(z.literal("")),
  department: z
    .string()
    .max(100, "Department must be under 100 characters")
    .optional()
    .or(z.literal("")),
})

export const businessEmployeeUpdateSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "First name can only contain letters, spaces, hyphens, and apostrophes")
    .optional(),
  middleName: z
    .string()
    .max(50, "Middle name must be under 50 characters")
    .optional()
    .or(z.literal("")),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must be under 50 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Last name can only contain letters, spaces, hyphens, and apostrophes")
    .optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER", "UNKNOWN"]).optional(),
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
  email: z
    .string()
    .email("Please enter a valid email")
    .max(100, "Email must be under 100 characters")
    .optional()
    .or(z.literal("")),
  employeeCode: z
    .string()
    .max(50, "Employee code must be under 50 characters")
    .optional()
    .or(z.literal("")),
  designation: z
    .string()
    .max(100, "Designation must be under 100 characters")
    .optional()
    .or(z.literal("")),
  department: z
    .string()
    .max(100, "Department must be under 100 characters")
    .optional()
    .or(z.literal("")),
  status: z.enum(["ACTIVE", "INACTIVE", "ON_LEAVE", "TERMINATED"]).optional(),
})

export const businessEmployeeDeactivateSchema = z.object({
  status: z.enum(["INACTIVE", "TERMINATED"]),
})

export type BusinessEmployeeCreateInput = z.infer<typeof businessEmployeeCreateSchema>
export type BusinessEmployeeUpdateInput = z.infer<typeof businessEmployeeUpdateSchema>
export type BusinessEmployeeDeactivateInput = z.infer<typeof businessEmployeeDeactivateSchema>

export { formatZodErrors, scrollToFirstError } from "./utils"
