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

  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const newStatus = customer.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"

  const updated = await prisma.customer.update({
    where: { id },
    data: { status: newStatus },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      status: true,
    },
  })

  return NextResponse.json({ user: updated })
}
