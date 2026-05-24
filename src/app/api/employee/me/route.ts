import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireEmployeeFromRequest } from "@/lib/auth/rbac"
import { calculateAgeFromDob } from "@/lib/utils/age"

export async function GET(request: Request) {
  try {
    const { auth } = requireEmployeeFromRequest(request)

    const employee = await prisma.employee.findFirst({
      where: { userId: auth.id },
      include: {
        address: true,
      },
    })

    if (!employee) {
      return NextResponse.json({ error: "Employee profile not found" }, { status: 404 })
    }

    return NextResponse.json({
      employee: {
        ...employee,
        createdAt: employee.createdAt.toISOString(),
        updatedAt: employee.updatedAt.toISOString(),
        dateOfBirth: employee.dateOfBirth?.toISOString() ?? null,
        age: calculateAgeFromDob(employee.dateOfBirth),
        approvedAt: employee.approvedAt?.toISOString() ?? null,
        deletedAt: employee.deletedAt?.toISOString() ?? null,
      },
    })
  } catch {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }
}
