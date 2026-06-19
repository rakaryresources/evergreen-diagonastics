"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/db"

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