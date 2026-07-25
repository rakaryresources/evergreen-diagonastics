"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/db"
import { inquirySchema, doctorInquirySchema, cartInquirySchema } from "@/lib/validations/inquiry"
import { contactSchema } from "@/lib/validations/contact"

export type InquiryFormState = {
  success: boolean
  message: string
}

export type DoctorInquiryFormState = {
  success: boolean
  message: string
}

export type ContactFormState = {
  success: boolean
  message: string
}

export type CartInquiryFormState = {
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

export async function submitDoctorInquiry(
  _previousState: DoctorInquiryFormState,
  formData: FormData,
): Promise<DoctorInquiryFormState> {
  const validation = doctorInquirySchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    membershipId: formData.get("membershipId"),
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
      email: "", // kept for backwards compatibility; membershipId is the real identifier here
      membershipId: validation.data.membershipId,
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

export async function submitCartInquiry(
  _previousState: CartInquiryFormState,
  formData: FormData,
): Promise<CartInquiryFormState> {
  const testNames = formData.getAll("testNames").map((v) => String(v)).filter(Boolean)

  const validation = cartInquirySchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    membershipId: formData.get("membershipId"),
    testNames,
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

  const { testNames: tests, membershipId, ...rest } = validation.data
  const serviceInterest = `Lab Tests: ${tests.join(", ")}`

  await prisma.inquiry.create({
    data: {
      ...rest,
      email: "", // kept for backwards compatibility; membershipId is the real identifier here
      membershipId,
      serviceInterest,
      preferredDate: parsePreferredDate(validation.data.preferredDate ?? undefined),
      message: validation.data.message || null,
    },
  })

  revalidatePath("/")
  revalidatePath("/admin")

  return {
    success: true,
    message: `Booking request received for ${tests.length} test${tests.length !== 1 ? "s" : ""}.`,
  }
}

export async function submitContact(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const validation = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    subject: formData.get("subject") || "",
    message: formData.get("message"),
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the contact details.",
    }
  }

  await prisma.contact.create({
    data: {
      name: validation.data.name,
      email: validation.data.email,
      phone: validation.data.phone || null,
      subject: validation.data.subject || null,
      message: validation.data.message,
    },
  })

  revalidatePath("/contact")
  revalidatePath("/admin/contacts")

  return {
    success: true,
    message: "Thank you for reaching out. We will get back to you soon.",
  }
}