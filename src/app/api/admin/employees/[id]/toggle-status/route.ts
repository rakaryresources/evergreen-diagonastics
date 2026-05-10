import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { createClient } from "@/lib/supabase/server"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user || user.user_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const employee = await prisma.employee.findUnique({ where: { id } })
  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  const newStatus = employee.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"

  const updated = await prisma.employee.update({
    where: { id },
    data: { status: newStatus },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      status: true,
    },
  })

  return NextResponse.json({ employee: updated })
}
