import { z } from "zod"

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter the visitor name").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  email: z.string().trim().email("Enter a valid email address"),
  serviceInterest: z.string().trim().min(2, "Choose a doctor or test").max(2000),
  preferredChannel: z.enum(["Call", "WhatsApp", "Visit"]),
  preferredDate: z.string().optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
})

export type InquiryInput = z.infer<typeof inquirySchema>

// Doctor enquiry: uses membership ID instead of email.
export const doctorInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter the visitor name").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  membershipId: z.string().trim().min(1, "Enter your membership ID"),
  serviceInterest: z.string().trim().min(2, "Choose a doctor or test").max(2000),
  preferredChannel: z.enum(["Call", "WhatsApp", "Visit"]),
  preferredDate: z.string().optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
})

export type DoctorInquiryInput = z.infer<typeof doctorInquirySchema>

// Cart-based enquiry: a single enquiry can reference multiple lab tests.
export const cartInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter the visitor name").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  membershipId: z.string().trim().min(1, "Enter your membership ID"),
  testNames: z.array(z.string().trim().min(1)).min(1, "Add at least one test"),
  preferredChannel: z.enum(["Call", "WhatsApp", "Visit"]),
  preferredDate: z.string().optional().default(""),
  message: z.string().trim().max(2000).optional().default(""),
})

export type CartInquiryInput = z.infer<typeof cartInquirySchema>