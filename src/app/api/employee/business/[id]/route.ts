import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireEmployeeFromRequest } from "@/lib/auth/rbac"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireEmployeeFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const business = await prisma.business.findUnique({ where: { id } })

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 })
  }

  const { ...data } = business

  return NextResponse.json({
    business: {
      ...data,
      creditLimit: business.creditLimit.toString(),
      createdAt: business.createdAt.toISOString(),
      updatedAt: business.updatedAt.toISOString(),
      deletedAt: business.deletedAt?.toISOString() ?? null,
    },
  })
}