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

  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  if (!customer.userId) {
    return NextResponse.json({ error: "User has no auth account" }, { status: 400 })
  }

  const password = generatePassword()

  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
    customer.userId,
    { password },
  )

  if (updateError) {
    return NextResponse.json(
      { error: updateError.message ?? "Failed to reset password" },
      { status: 500 },
    )
  }

  return NextResponse.json({
    credentials: { email: customer.email, password },
  })
}