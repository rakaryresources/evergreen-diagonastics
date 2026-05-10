import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { createClient } from "@/lib/supabase/server"

export async function GET(request: Request) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  const employee = await prisma.employee.findFirst({
    where: { userId: user.id },
    include: {
      address: true,
      compensation: true,
      documents: true,
    },
  })

  if (!employee) {
    return NextResponse.json({ error: "Employee profile not found" }, { status: 404 })
  }

  return NextResponse.json({
    employee: {
      ...employee,
      basicSalary: employee.compensation?.basicSalary?.toString() ?? null,
      directAllowance: employee.compensation?.directAllowance?.toString() ?? null,
      travellingAllowance: employee.compensation?.travellingAllowance?.toString() ?? null,
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
      dateOfBirth: employee.dateOfBirth?.toISOString() ?? null,
      approvedAt: employee.approvedAt?.toISOString() ?? null,
      deletedAt: employee.deletedAt?.toISOString() ?? null,
    },
  })
}
