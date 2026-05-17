import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

function generatePassword(): string {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%"
  let password = ""
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return password
}

function calculateAge(dob: Date): number {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
  return age
}

export async function POST(request: NextRequest) {
  let auth
  try {
    auth = requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const adminRecord = await prisma.admin.findFirst({
    where: { userId: auth.auth.id },
  })

  if (!adminRecord) {
    return NextResponse.json({ error: "Admin profile not found" }, { status: 404 })
  }

  const body = await request.json()
  const { firstName, middleName, lastName, email, phone, gender, title, dateOfBirth, bloodGroup, city, address, houseNo, whatsappNo } = body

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
    app_metadata: {
      role: "employee",
      authMethod: "EMAIL_PASSWORD",
      forcePasswordChange: true,
    },
    user_metadata: {
      name: `${firstName} ${lastName}`.trim(),
    },
  })

  if (createError || !authData.user) {
    return NextResponse.json(
      { error: createError?.message ?? "Failed to create auth user" },
      { status: 500 },
    )
  }

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null
  const age = parsedDob ? calculateAge(parsedDob) : null

  const employee = await prisma.$transaction(async (tx) => {
    const emp = await tx.employee.create({
      data: {
        firstName,
        middleName: middleName || null,
        lastName,
        email,
        phone,
        gender: gender || "UNKNOWN",
        title: title || null,
        dateOfBirth: parsedDob,
        age,
        bloodGroup: bloodGroup || null,
        userId: authData.user.id,
        status: "ACTIVE",
        approvedByAdminId: adminRecord.id,
        approvedAt: new Date(),
      },
    })

    if (city || address || houseNo || whatsappNo) {
      await tx.employeeAddress.create({
        data: {
          employeeId: emp.id,
          city: city || null,
          address: address || null,
          houseNo: houseNo || null,
          whatsappNo: whatsappNo || null,
        },
      })
    }

    return emp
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