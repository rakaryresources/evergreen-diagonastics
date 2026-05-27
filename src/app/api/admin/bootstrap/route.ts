import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { PREFIX_ADMIN } from "@/lib/id-generator"

export async function POST(request: NextRequest) {
  const bootstrapKey = request.headers.get("x-bootstrap-key")

  if (!bootstrapKey || bootstrapKey !== process.env.ADMIN_BOOTSTRAP_KEY) {
    return NextResponse.json({ error: "Invalid bootstrap key" }, { status: 403 })
  }

  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    return NextResponse.json({ error: "ADMIN_EMAIL and ADMIN_PASSWORD not configured" }, { status: 500 })
  }

  const existing = await prisma.admin.findFirst({ where: { email: adminEmail } })
  if (existing) {
    return NextResponse.json({ message: "Admin already exists", id: existing.id })
  }

  const { data: authData, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email: adminEmail,
    password: adminPassword,
    email_confirm: true,
    app_metadata: { role: "super_admin", authMethod: "EMAIL_PASSWORD" },
  })

  if (createError || !authData.user) {
    return NextResponse.json({ error: createError?.message ?? "Failed to create auth user" }, { status: 500 })
  }

  try {
    const admin = await prisma.admin.create({
      data: {
        adminCode: `${PREFIX_ADMIN}001`,
        firstName: "Admin",
        lastName: "User",
        phone: "0000000000",
        email: adminEmail,
        userId: authData.user.id,
        isSuperAdmin: true,
      },
    })

    return NextResponse.json({ message: "Admin created", id: admin.id })
  } catch (err) {
    await supabaseAdmin.auth.admin.deleteUser(authData.user.id)
    throw err
  }
}