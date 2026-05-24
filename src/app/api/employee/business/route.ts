import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireEmployeeFromRequest } from "@/lib/auth/rbac"

export async function GET(request: Request) {
  try {
    requireEmployeeFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const url = new URL(request.url)
  const status = url.searchParams.get("status")
  const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1", 10))
  const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get("limit") ?? "10", 10)))
  const skip = (page - 1) * limit

  const where = status === "ACTIVE"
    ? { isActive: true }
    : status === "INACTIVE"
      ? { isActive: false }
      : {}

  const [businesses, total] = await Promise.all([
    prisma.business.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      select: {
        id: true,
        businessCode: true,
        name: true,
        type: true,
        contactPersonName: true,
        contactPhone: true,
        contactEmail: true,
        isActive: true,
        createdAt: true,
      },
    }),
    prisma.business.count({ where }),
  ])

  return NextResponse.json({ businesses, total, page, limit, totalPages: Math.ceil(total / limit) })
}