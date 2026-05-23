import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { generatePassword, generateUniqueCode } from "@/lib/utils/crypto"

type FamilyRole = "HEAD" | "SPOUSE" | "CHILD" | "PARENT" | "GUARDIAN" | "OTHER"

const VALID_ROLES: FamilyRole[] = ["HEAD", "SPOUSE", "CHILD", "PARENT", "GUARDIAN", "OTHER"]

export async function POST(request: NextRequest) {
  let auth
  try {
    auth = requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
  const {
    firstName,
    middleName,
    lastName,
    email,
    phone,
    gender,
    familyAction,
    familyRole,
    useExistingAddressFrom,
    addressLine1,
    addressLine2,
    city,
    state,
    postalCode,
  } = body

  if (!firstName || !lastName || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  try {
  const existingEmail = await prisma.customer.findFirst({ where: { email } })
  if (existingEmail) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 })
  }

  const employeeRecord = await prisma.admin.findFirst({
    where: { userId: auth.auth.id },
  })

  let resolvedAddress = {
    addressLine1: addressLine1 || null,
    addressLine2: addressLine2 || null,
    city: city || null,
    state: state || null,
    postalCode: postalCode || null,
  }

  if (useExistingAddressFrom) {
    const sourceCustomer = await prisma.customer.findUnique({
      where: { id: useExistingAddressFrom },
      select: {
        addressLine1: true,
        addressLine2: true,
        city: true,
        state: true,
        postalCode: true,
      },
    })
    if (sourceCustomer && sourceCustomer.addressLine1) {
      resolvedAddress = {
        addressLine1: sourceCustomer.addressLine1,
        addressLine2: sourceCustomer.addressLine2,
        city: sourceCustomer.city,
        state: sourceCustomer.state,
        postalCode: sourceCustomer.postalCode,
      }
    }
  }

  const password = generatePassword()

  const { data: authData, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    app_metadata: {
      role: "customer",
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

  const customerCode = await generateUniqueCode(
    "CUS",
    (code) => prisma.customer.findUnique({ where: { customerCode: code } }),
  )

  const validGenders = ["MALE", "FEMALE", "OTHER", "UNKNOWN"] as const
  const safeGender = validGenders.includes(gender as (typeof validGenders)[number])
    ? (gender as (typeof validGenders)[number])
    : "UNKNOWN"

  let customer
  try {
    customer = await prisma.customer.create({
      data: {
        customerCode,
        firstName,
        middleName: middleName || null,
        lastName,
        email,
        phone,
        gender: safeGender,
        userId: authData.user.id,
        status: "ACTIVE",
        addressLine1: resolvedAddress.addressLine1,
        addressLine2: resolvedAddress.addressLine2,
        city: resolvedAddress.city,
        state: resolvedAddress.state,
        postalCode: resolvedAddress.postalCode,
        registeredById: employeeRecord?.id ?? null,
      },
    })
  } catch (dbError: any) {
    try { await supabaseAdmin.auth.admin.deleteUser(authData.user.id) } catch {}
    if (dbError?.code === "P2003") {
      return NextResponse.json(
        { error: "Database constraint error: " + (dbError.meta?.constraint ?? dbError.message) },
        { status: 400 },
      )
    }
    throw dbError
  }

  let familyLinked = false
  let familyName: string | null = null

  if (familyAction === "join" && familyRole && VALID_ROLES.includes(familyRole as FamilyRole)) {
    const existingCustomers = await prisma.customer.findMany({
      where: {
        phone,
        id: { not: customer.id },
        deletedAt: null,
      },
      include: { familyMembers: true },
    })

    if (existingCustomers.length > 0) {
      let existingFamilyId: string | null = null

      for (const ec of existingCustomers) {
        if (ec.familyMembers.length > 0) {
          existingFamilyId = ec.familyMembers[0].familyId
          break
        }
      }

      if (!existingFamilyId) {
        const newFamilyCode = await generateUniqueCode(
          "FAM",
          (code) => prisma.family.findUnique({ where: { familyCode: code } }),
        )

        const familyNameStr = `${existingCustomers[0].lastName} Family`
        const newFamily = await prisma.family.create({
          data: {
            familyCode: newFamilyCode,
            displayName: familyNameStr,
            createdByEmployeeId: employeeRecord?.id ?? null,
          },
        })
        existingFamilyId = newFamily.id
        familyName = familyNameStr

        const headCustomer = existingCustomers[0]
        await prisma.familyMember.create({
          data: {
            familyId: existingFamilyId,
            customerId: headCustomer.id,
            role: "HEAD",
            addedByEmployeeId: employeeRecord?.id ?? null,
          },
        })

        for (let i = 1; i < existingCustomers.length; i++) {
          const alreadyLinked = await prisma.familyMember.findUnique({
            where: {
              familyId_customerId: { familyId: existingFamilyId, customerId: existingCustomers[i].id },
            },
          }).catch(() => null)

          if (!alreadyLinked) {
            await prisma.familyMember.create({
              data: {
                familyId: existingFamilyId,
                customerId: existingCustomers[i].id,
                role: "OTHER",
                addedByEmployeeId: employeeRecord?.id ?? null,
              },
            })
          }
        }
      } else {
        const family = await prisma.family.findUnique({ where: { id: existingFamilyId } })
        if (family) familyName = family.displayName
      }

      const alreadyLinked = await prisma.familyMember.findUnique({
        where: {
          familyId_customerId: { familyId: existingFamilyId!, customerId: customer.id },
        },
      }).catch(() => null)

      if (!alreadyLinked) {
        await prisma.familyMember.create({
          data: {
            familyId: existingFamilyId!,
            customerId: customer.id,
            role: familyRole as FamilyRole,
            addedByEmployeeId: employeeRecord?.id ?? null,
          },
        })
      }

      familyLinked = true
    }
  }

  const fullCustomer = await prisma.customer.findUnique({
    where: { id: customer.id },
    include: {
      familyMembers: {
        select: {
          id: true,
          role: true,
          family: { select: { id: true, familyCode: true, displayName: true } },
        },
      },
    },
  })

  return NextResponse.json({
    user: {
      id: customer.id,
      customerCode: customer.customerCode,
      firstName: customer.firstName,
      middleName: customer.middleName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      status: customer.status,
      createdAt: customer.createdAt,
      families: fullCustomer?.familyMembers ?? [],
    },
    credentials: { email, password },
    familyLinked,
    familyName,
  })
  } catch (err: any) {
    console.error("[admin/users/create] Error:", err)
    return NextResponse.json(
      { error: err?.message ?? "Failed to create user" },
      { status: 500 },
    )
  }
}