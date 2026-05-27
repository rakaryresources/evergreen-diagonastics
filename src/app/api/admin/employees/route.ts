import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(request: Request) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const url = new URL(request.url)
  const status = url.searchParams.get("status")
  const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1", 10))
  const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get("limit") ?? "10", 10)))
  const skip = (page - 1) * limit

  const where = {
    ...(status && ["ACTIVE", "SUSPENDED", "TERMINATED"].includes(status)
      ? { status: status as "ACTIVE" | "SUSPENDED" | "TERMINATED" }
      : {}),
    deletedAt: null,
  }

  const [employees, total] = await Promise.all([
    prisma.employee.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      select: {
        id: true,
        firstName: true,
        middleName: true,
        lastName: true,
        phone: true,
        email: true,
        status: true,
        createdAt: true,
        approvedAt: true,
        address: {
          select: { city: true },
        },
      },
    }),
    prisma.employee.count({ where }),
  ])

  return NextResponse.json({ employees, total, page, limit, totalPages: Math.ceil(total / limit) })
}