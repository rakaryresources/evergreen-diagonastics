import { z } from "zod"

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter the visitor name").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  email: z.string().trim().email("Enter a valid email address"),
  serviceInterest: z.string().trim().min(2, "Choose a doctor or test").max(160),
  preferredChannel: z.enum(["Call", "WhatsApp", "Visit"]),
  preferredDate: z.string().optional().default(""),
  message: z.string().trim().max(1000).optional().default(""),
})

export type InquiryInput = z.infer<typeof inquirySchema>