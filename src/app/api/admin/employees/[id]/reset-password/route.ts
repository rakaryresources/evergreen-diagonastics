import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { prisma } from "@/lib/db"
import { createClient as createSupabaseServer } from "@/lib/supabase/server"

function generatePassword(): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%"
  let password = ""
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createSupabaseServer()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user || user.user_metadata?.role !== "admin") {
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

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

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
