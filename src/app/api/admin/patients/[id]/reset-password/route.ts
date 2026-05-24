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

  const patient = await prisma.patient.findUnique({ where: { id } })
  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  if (!patient.userId) {
    return NextResponse.json({ error: "Patient has no auth account" }, { status: 400 })
  }

  const password = generatePassword()

  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
    patient.userId,
    { password },
  )

  if (updateError) {
    return NextResponse.json(
      { error: updateError.message ?? "Failed to reset password" },
      { status: 500 },
    )
  }

  return NextResponse.json({ success: true })
}