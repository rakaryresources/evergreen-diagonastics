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

  const employee = await prisma.employee.findUnique({ where: { id } })
  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  const newStatus = employee.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"

  const updated = await prisma.employee.update({
    where: { id },
    data: { status: newStatus },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      status: true,
    },
  })

  return NextResponse.json({ employee: updated })
}