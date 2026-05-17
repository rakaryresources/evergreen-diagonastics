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
  const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1", 10))
  const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get("limit") ?? "20", 10)))
  const skip = (page - 1) * limit

  const [families, total] = await Promise.all([
    prisma.family.findMany({
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      include: {
        members: {
          select: {
            id: true,
            role: true,
            customerId: true,
            customer: {
              select: {
                id: true,
                customerCode: true,
                firstName: true,
                middleName: true,
                lastName: true,
                phone: true,
                email: true,
                status: true,
              },
            },
          },
        },
      },
    }),
    prisma.family.count(),
  ])

  return NextResponse.json({
    families,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  })
}