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

  const existing = await prisma.business.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 })
  }

  const updated = await prisma.business.update({
    where: { id },
    data: { isActive: !existing.isActive },
  })

  return NextResponse.json({ business: { id: updated.id, isActive: updated.isActive } })
}