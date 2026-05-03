import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth/server"

type StaffStatus = "PENDING" | "APPROVED" | "SUSPENDED" | "REJECTED"

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session?.user?.id || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const url = new URL(request.url)
  const status = url.searchParams.get("status")

  const where = status ? { status: status as StaffStatus } : {}


  const staff = await prisma.staff.findMany({
    where,
    orderBy: { createdAt: "desc" },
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
      rejectedReason: true,
    },
  })

  return NextResponse.json({ staff })
}
