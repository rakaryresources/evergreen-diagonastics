import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { generatePassword } from "@/lib/utils/crypto"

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

  const employee = await prisma.employee.findUnique({ where: { id } })
  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  if (!employee.userId) {
    return NextResponse.json({ error: "Employee has no auth account" }, { status: 400 })
  }

  const password = generatePassword()

  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
    employee.userId,
    { password },
  )

  if (updateError) {
    return NextResponse.json(
      { error: updateError.message ?? "Failed to reset password" },
      { status: 500 },
    )
  }

  return NextResponse.json({
    credentials: { email: employee.email, password },
  })
}