import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const patient = await prisma.patient.findUnique({ where: { id } })
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  const newStatus = patient.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"

  const updated = await prisma.patient.update({
    where: { id },
    data: { status: newStatus },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      status: true,
    },
  })

  return NextResponse.json({ patient: updated })
}