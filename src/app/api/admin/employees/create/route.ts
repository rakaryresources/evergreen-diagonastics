import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { generatePassword } from "@/lib/utils/crypto"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { checkEmailConflict, formatEmailConflictError } from "@/lib/auth/email-conflict"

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
    console.error("[admin/employees/create] Admin profile not found for userId:", auth.auth.id)
    return NextResponse.json(
      { error: "Admin profile not found. Please run bootstrap or ensure your admin account is properly linked." },
      { status: 404 },
    )
  }

  const body = await request.json()
  const { firstName, middleName, lastName, email, phone, gender, title, dateOfBirth, bloodGroup, pincode, city, state, address } = body

  if (!firstName || !lastName || !email || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const existingPhone = await prisma.employee.findUnique({ where: { phone } })
  if (existingPhone) {
    return NextResponse.json({ error: "An employee with this phone already exists" }, { status: 409 })
  }

  const emailCheck = await checkEmailConflict(email, { excludeRole: "employee" })
  if (emailCheck.conflict) {
    return NextResponse.json(
      { error: formatEmailConflictError(emailCheck.entityType) },
      { status: 409 },
    )
  }

  const password = generatePassword()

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
    const message = createError?.message ?? "Failed to create auth user"
    const normalized = message.toLowerCase()
    if (normalized.includes("already been registered") || normalized.includes("already registered")) {
      return NextResponse.json(
        { error: formatEmailConflictError("employee") },
        { status: 409 },
      )
    }

    return NextResponse.json(
      { error: message },
      { status: 500 },
    )
  }

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null

  try {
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
          age: calculateAgeFromDob(parsedDob),
          bloodGroup: bloodGroup || null,
          userId: authData.user.id,
          status: "ACTIVE",
          approvedByAdminId: adminRecord.id,
          approvedAt: new Date(),
        },
      })

      if (pincode || city || state || address) {
        await tx.employeeAddress.create({
          data: {
            employeeId: emp.id,
            pincode: pincode || null,
            city: city || null,
            state: state || null,
            address: address || null,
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
  } catch (dbError) {
    try {
      await supabaseAdmin.auth.admin.deleteUser(authData.user.id)
    } catch {}
    throw dbError
  }
}