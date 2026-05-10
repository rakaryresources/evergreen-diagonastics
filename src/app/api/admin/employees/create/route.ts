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

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServer()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user || user.user_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const adminRecord = await prisma.admin.findFirst({
    where: { userId: user.id },
  })

  if (!adminRecord) {
    return NextResponse.json({ error: "Admin profile not found" }, { status: 404 })
  }

  const body = await request.json()
  const { firstName, middleName, lastName, email, phone, gender } = body

  if (!firstName || !lastName || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const existingPhone = await prisma.employee.findUnique({ where: { phone } })
  if (existingPhone) {
    return NextResponse.json({ error: "An employee with this phone already exists" }, { status: 409 })
  }

  const existingEmail = await prisma.employee.findUnique({ where: { email } })
  if (existingEmail) {
    return NextResponse.json({ error: "An employee with this email already exists" }, { status: 409 })
  }

  const password = generatePassword()

  const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

  const { data: authData, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      name: `${firstName} ${lastName}`.trim(),
      role: "employee",
    },
  })

  if (createError || !authData.user) {
    return NextResponse.json(
      { error: createError?.message ?? "Failed to create auth user" },
      { status: 500 },
    )
  }

  const employee = await prisma.employee.create({
    data: {
      firstName,
      middleName: middleName || null,
      lastName,
      email,
      phone,
      gender: gender || "UNKNOWN",
      userId: authData.user.id,
      status: "ACTIVE",
      approvedByAdminId: adminRecord.id,
      approvedAt: new Date(),
    },
  })

  return NextResponse.json({
    employee: {
      id: employee.id,
      firstName: employee.firstName,
      middleName: employee.middleName,
      lastName: employee.lastName,
      email: employee.email,
      phone: employee.phone,
      status: employee.status,
      createdAt: employee.createdAt,
    },
    credentials: { email, password },
  })
}
