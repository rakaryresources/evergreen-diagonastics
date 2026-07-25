"use server"

import { revalidatePath } from "next/cache"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { createTestSchema, updateTestSchema } from "@/lib/validations/test"
import { createDoctorSchema, updateDoctorSchema } from "@/lib/validations/doctor"
import { createCategorySchema, updateCategorySchema } from "@/lib/validations/category"
import { createMedicineSchema, updateMedicineSchema } from "@/lib/validations/medicine"

export type CreateTestState = {
  success: boolean
  message: string
}

export type CreateDoctorState = {
  success: boolean
  message: string
}

export type UpdateTestState = {
  success: boolean
  message: string
}

export type UpdateDoctorState = {
  success: boolean
  message: string
}

export type DeleteState = {
  success: boolean
  message: string
}

export type CreateCategoryState = {
  success: boolean
  message: string
}

export type UpdateCategoryState = {
  success: boolean
  message: string
}

export type CreateMedicineState = {
  success: boolean
  message: string
}

export type UpdateMedicineState = {
  success: boolean
  message: string
}

async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    throw new Error("Unauthorized")
  }
  return session
}

export async function updateInquiryStatus(id: string, status: string) {
  const validStatuses = ["NEW", "CONTACTED", "BOOKED", "CLOSED"]
  if (!validStatuses.includes(status)) {
    return { success: false, message: "Invalid status" }
  }

  await prisma.inquiry.update({
    where: { id },
    data: { status: status as "NEW" | "CONTACTED" | "BOOKED" | "CLOSED" },
  })

  revalidatePath("/admin")
  return { success: true, message: `Status updated to ${status}` }
}

export async function createTest(
  _previousState: CreateTestState,
  formData: FormData,
): Promise<CreateTestState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const validation = createTestSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    price: formData.get("price"),
    details: formData.get("details"),
    sortOrder: formData.get("sortOrder") || 0,
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the test details.",
    }
  }

  try {
    const test = await prisma.test.create({ data: validation.data })

    revalidatePath("/admin/tests")
    revalidatePath("/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: `${test.name} was added.` }
  } catch {
    return {
      success: false,
      message: "The test could not be added. Please try again.",
    }
  }
}

export async function updateTest(
  _previousState: UpdateTestState,
  formData: FormData,
): Promise<UpdateTestState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const id = formData.get("id") as string
  if (!id) {
    return { success: false, message: "Test ID is required." }
  }

  const validation = updateTestSchema.safeParse({
    id,
    name: formData.get("name"),
    category: formData.get("category"),
    price: formData.get("price"),
    details: formData.get("details"),
    sortOrder: formData.get("sortOrder") || 0,
    isActive: formData.get("isActive") === "true",
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the test details.",
    }
  }

  try {
    const { id: _id, ...data } = validation.data
    const test = await prisma.test.update({ where: { id }, data })

    revalidatePath("/admin/tests")
    revalidatePath("/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: `${test.name} was updated.` }
  } catch {
    return {
      success: false,
      message: "The test could not be updated. Please try again.",
    }
  }
}

export async function deleteTest(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.test.update({ where: { id }, data: { isActive: false } })

    revalidatePath("/admin/tests")
    revalidatePath("/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: "Test was removed." }
  } catch {
    return { success: false, message: "Could not remove test." }
  }
}

export async function createDoctor(
  _previousState: CreateDoctorState,
  formData: FormData,
): Promise<CreateDoctorState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const validation = createDoctorSchema.safeParse({
    name: formData.get("name"),
    specialty: formData.get("specialty"),
    experience: formData.get("experience"),
    hospital: formData.get("hospital"),
    fee: formData.get("fee"),
    description: formData.get("description"),
    image: formData.get("image") || "",
    sortOrder: formData.get("sortOrder") || 0,
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the doctor details.",
    }
  }

  const data = {
    ...validation.data,
    image: validation.data.image ? validation.data.image : null,
  }

  try {
    const doctor = await prisma.doctor.create({ data })

    revalidatePath("/admin/doctors")
    revalidatePath("/doctors")

    return { success: true, message: `${doctor.name} was added.` }
  } catch {
    return {
      success: false,
      message: "The doctor could not be added. Please try again.",
    }
  }
}

export async function updateDoctor(
  _previousState: UpdateDoctorState,
  formData: FormData,
): Promise<UpdateDoctorState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const id = formData.get("id") as string
  if (!id) {
    return { success: false, message: "Doctor ID is required." }
  }

  const validation = updateDoctorSchema.safeParse({
    id,
    name: formData.get("name"),
    specialty: formData.get("specialty"),
    experience: formData.get("experience"),
    hospital: formData.get("hospital"),
    fee: formData.get("fee"),
    description: formData.get("description"),
    image: formData.get("image") || "",
    sortOrder: formData.get("sortOrder") || 0,
    isActive: formData.get("isActive") === "true",
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the doctor details.",
    }
  }

  const data = {
    ...validation.data,
    image: validation.data.image ? validation.data.image : null,
  }
  const { id: _id, ...updateData } = data

  try {
    const doctor = await prisma.doctor.update({ where: { id }, data: updateData })

    revalidatePath("/admin/doctors")
    revalidatePath("/doctors")

    return { success: true, message: `${doctor.name} was updated.` }
  } catch {
    return {
      success: false,
      message: "The doctor could not be updated. Please try again.",
    }
  }
}

export async function deleteDoctor(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.doctor.update({ where: { id }, data: { isActive: false } })

    revalidatePath("/admin/doctors")
    revalidatePath("/doctors")

    return { success: true, message: "Doctor was removed." }
  } catch {
    return { success: false, message: "Could not remove doctor." }
  }
}

export async function deleteContact(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.contact.delete({ where: { id } })

    revalidatePath("/admin/contacts")

    return { success: true, message: "Contact was deleted." }
  } catch {
    return { success: false, message: "Could not delete contact." }
  }
}

export async function createCategory(
  _previousState: CreateCategoryState,
  formData: FormData,
): Promise<CreateCategoryState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const validation = createCategorySchema.safeParse({
    name: formData.get("name"),
    type: formData.get("type"),
    sortOrder: formData.get("sortOrder") || 0,
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the category details.",
    }
  }

  try {
    const category = await prisma.testCategory.create({ data: validation.data })

    revalidatePath("/admin/categories")
    revalidatePath("/admin/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: `${category.name} was added.` }
  } catch {
    return {
      success: false,
      message: "The category could not be added. Please try again.",
    }
  }
}

export async function updateCategory(
  _previousState: UpdateCategoryState,
  formData: FormData,
): Promise<UpdateCategoryState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const id = formData.get("id") as string
  if (!id) {
    return { success: false, message: "Category ID is required." }
  }

  const validation = updateCategorySchema.safeParse({
    id,
    name: formData.get("name"),
    type: formData.get("type"),
    sortOrder: formData.get("sortOrder") || 0,
    isActive: formData.get("isActive") === "true",
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the category details.",
    }
  }

  try {
    const { id: _id, ...data } = validation.data
    const category = await prisma.testCategory.update({ where: { id }, data })

    revalidatePath("/admin/categories")
    revalidatePath("/admin/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: `${category.name} was updated.` }
  } catch {
    return {
      success: false,
      message: "The category could not be updated. Please try again.",
    }
  }
}

export async function deleteCategory(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.testCategory.update({ where: { id }, data: { isActive: false } })

    revalidatePath("/admin/categories")
    revalidatePath("/admin/tests")
    revalidatePath("/lab-tests")

    return { success: true, message: "Category was removed." }
  } catch {
    return { success: false, message: "Could not remove category." }
  }
}

export async function createMedicine(
  _previousState: CreateMedicineState,
  formData: FormData,
): Promise<CreateMedicineState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const validation = createMedicineSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    sortOrder: formData.get("sortOrder") || 0,
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the medicine details.",
    }
  }

  try {
    const medicine = await prisma.medicine.create({ data: validation.data })

    revalidatePath("/admin/medicine")

    return { success: true, message: `${medicine.name} was added.` }
  } catch {
    return {
      success: false,
      message: "The medicine could not be added. Please try again.",
    }
  }
}

export async function updateMedicine(
  _previousState: UpdateMedicineState,
  formData: FormData,
): Promise<UpdateMedicineState> {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return { success: false, message: "Your session has expired. Please sign in again." }
  }

  const id = formData.get("id") as string
  if (!id) {
    return { success: false, message: "Medicine ID is required." }
  }

  const validation = updateMedicineSchema.safeParse({
    id,
    name: formData.get("name"),
    description: formData.get("description"),
    price: formData.get("price"),
    stock: formData.get("stock"),
    sortOrder: formData.get("sortOrder") || 0,
    isActive: formData.get("isActive") === "true",
  })

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.issues[0]?.message ?? "Please check the medicine details.",
    }
  }

  try {
    const { id: _id, ...data } = validation.data
    const medicine = await prisma.medicine.update({ where: { id }, data })

    revalidatePath("/admin/medicine")

    return { success: true, message: `${medicine.name} was updated.` }
  } catch {
    return {
      success: false,
      message: "The medicine could not be updated. Please try again.",
    }
  }
}

export async function deleteMedicine(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.medicine.update({ where: { id }, data: { isActive: false } })

    revalidatePath("/admin/medicine")

    return { success: true, message: "Medicine was removed." }
  } catch {
    return { success: false, message: "Could not remove medicine." }
  }
}

export async function deleteInquiry(id: string): Promise<DeleteState> {
  await requireAdmin()

  try {
    await prisma.inquiry.delete({ where: { id } })

    revalidatePath("/admin/inquiries")

    return { success: true, message: "Inquiry was deleted." }
  } catch {
    return { success: false, message: "Could not delete inquiry." }
  }
}

export async function deleteInquiries(ids: string[]): Promise<DeleteState> {
  await requireAdmin()

  if (!ids.length) {
    return { success: false, message: "No inquiries selected." }
  }

  try {
    const result = await prisma.inquiry.deleteMany({
      where: { id: { in: ids } },
    })

    revalidatePath("/admin/inquiries")

    return {
      success: true,
      message: `${result.count} inquir${result.count !== 1 ? "ies" : "y"} deleted.`,
    }
  } catch {
    return { success: false, message: "Could not delete inquiries." }
  }
}
