"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/db"
import { inquirySchema } from "@/lib/validations/inquiry"

export type InquiryFormState = {
  success: boolean
  message: string
}

function parsePreferredDate(value: string | undefined) {
  if (!value) return null

  const parsedDate = new Date(`${value}T00:00:00`)
  if (Number.isNaN(parsedDate.getTime())) return null

  return parsedDate
}

export async function submitInquiry(
  _previousState: InquiryFormState,
  formData: FormData,
): Promise<InquiryFormState> {
  const validation = inquirySchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    serviceInterest: formData.get("serviceInterest"),
    preferredChannel: formData.get("preferredChannel"),
    preferredDate: formData.get("preferredDate") || "",
    message: formData.get("message") || "",
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the enquiry details.",
    }
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      fullName: validation.data.fullName,
      phone: validation.data.phone,
      email: validation.data.email,
      serviceInterest: validation.data.serviceInterest,
      preferredChannel: validation.data.preferredChannel,
      preferredDate: parsePreferredDate(validation.data.preferredDate ?? undefined),
      message: validation.data.message || null,
    },
  })

  revalidatePath("/")
  revalidatePath("/admin")

  return {
    success: true,
    message: `Inquiry received for ${inquiry.serviceInterest}.`,
  }
}