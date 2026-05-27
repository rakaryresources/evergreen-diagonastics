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
    ...(status && ["ACTIVE", "SUSPENDED"].includes(status)
      ? { status: status as "ACTIVE" | "SUSPENDED" }
      : {}),
    deletedAt: null,
  }

  const [patients, total] = await Promise.all([
    prisma.patient.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      select: {
        id: true,
        patientCode: true,
        firstName: true,
        middleName: true,
        lastName: true,
        phone: true,
        email: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.patient.count({ where }),
  ])

  return NextResponse.json({ patients, total, page, limit, totalPages: Math.ceil(total / limit) })
}