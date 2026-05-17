import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"

function generateCustomerCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let code = "CUS"
  for (let i = 0; i < 7; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  const onboardingToken =
    typeof body?.onboardingToken === "string" ? body.onboardingToken.trim() : ""
  const firstName = typeof body?.firstName === "string" ? body.firstName.trim() : ""
  const middleName = typeof body?.middleName === "string" ? body.middleName.trim() : ""
  const lastName = typeof body?.lastName === "string" ? body.lastName.trim() : ""
  const dateOfBirth = typeof body?.dateOfBirth === "string" ? body.dateOfBirth : null
  const gender = typeof body?.gender === "string" ? body.gender : "UNKNOWN"
  const email = typeof body?.email === "string" ? body.email.trim() : ""
  const addressLine1 = typeof body?.addressLine1 === "string" ? body.addressLine1.trim() : ""
  const addressLine2 = typeof body?.addressLine2 === "string" ? body.addressLine2.trim() : ""
  const city = typeof body?.city === "string" ? body.city.trim() : ""
  const state = typeof body?.state === "string" ? body.state.trim() : ""
  const postalCode = typeof body?.postalCode === "string" ? body.postalCode.trim() : ""

  if (!firstName || !lastName) {
    return NextResponse.json(
      { error: "First name and last name are required" },
      { status: 400 },
    )
  }

  if (!onboardingToken) {
    return NextResponse.json({ error: "Missing onboarding token" }, { status: 400 })
  }

  const otpSession = await prisma.otpSession.findUnique({
    where: { id: onboardingToken },
  })

  if (!otpSession || otpSession.status !== "VERIFIED") {
    return NextResponse.json(
      { error: "Invalid or expired onboarding session" },
      { status: 400 },
    )
  }

  if (otpSession.expiresAt < new Date()) {
    return NextResponse.json({ error: "Onboarding session expired" }, { status: 400 })
  }

  if (!otpSession.phone) {
    return NextResponse.json({ error: "No phone number in session" }, { status: 400 })
  }

  const existing = await prisma.customer.findFirst({
    where: { phone: otpSession.phone },
  })

  if (existing) {
    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone: otpSession.phone,
      role: "customer",
      profileId: existing.id,
      existingUserId: existing.userId,
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({
      ok: true,
      existing: true,
      customer: {
        id: existing.id,
        customerCode: existing.customerCode,
        firstName: existing.firstName,
        lastName: existing.lastName,
        phone: existing.phone,
      },
      redirectTo: "/user",
      ...tokens,
    })
  }

  let familyMember = false
  const duplicatePhoneCount = await prisma.customer.count({
    where: { phone: otpSession.phone },
  })
  if (duplicatePhoneCount > 0) {
    familyMember = true
  }

  let customerCode = generateCustomerCode()
  while (await prisma.customer.findUnique({ where: { customerCode } })) {
    customerCode = generateCustomerCode()
  }

  const validGenders = ["MALE", "FEMALE", "OTHER", "UNKNOWN"] as const
  const safeGender = validGenders.includes(gender as (typeof validGenders)[number])
    ? (gender as (typeof validGenders)[number])
    : "UNKNOWN"

  const customer = await prisma.customer.create({
    data: {
      customerCode,
      firstName,
      middleName: middleName || null,
      lastName,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      gender: safeGender,
      phone: otpSession.phone,
      email: email || null,
      addressLine1: addressLine1 || null,
      addressLine2: addressLine2 || null,
      city: city || null,
      state: state || null,
      postalCode: postalCode || null,
    },
  })

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: { customerId: customer.id },
  })

  if (familyMember) {
    const existingCustomers = await prisma.customer.findMany({
      where: {
        phone: otpSession.phone,
        id: { not: customer.id },
      },
      include: { familyMembers: true },
    })

    let existingFamilyId: string | null = null

    for (const ec of existingCustomers) {
      if (ec.familyMembers.length > 0) {
        existingFamilyId = ec.familyMembers[0].familyId
        break
      }
    }

    if (!existingFamilyId) {
      let newFamilyCode = "FAM" + Math.random().toString(36).substring(2, 9).toUpperCase()
      while (await prisma.family.findUnique({ where: { familyCode: newFamilyCode } })) {
        newFamilyCode = "FAM" + Math.random().toString(36).substring(2, 9).toUpperCase()
      }

      const familyName = `${lastName} Family`
      const newFamily = await prisma.family.create({
        data: {
          familyCode: newFamilyCode,
          displayName: familyName,
        },
      })
      existingFamilyId = newFamily.id

      const headCustomer = existingCustomers[0]
      await prisma.familyMember.create({
        data: {
          familyId: existingFamilyId,
          customerId: headCustomer.id,
          role: "HEAD",
        },
      })
    }

    await prisma.familyMember.create({
      data: {
        familyId: existingFamilyId,
        customerId: customer.id,
        role: "OTHER",
      },
    })
  }

  try {
    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone: otpSession.phone,
      role: "customer",
      profileId: customer.id,
    })

    await prisma.customer.update({
      where: { id: customer.id },
      data: { userId: authUserId },
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({
      ok: true,
      customer: {
        id: customer.id,
        customerCode: customer.customerCode,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
      },
      redirectTo: "/user",
      ...tokens,
    })
  } catch (err: any) {
    console.error("[customer/onboard] auth setup failed:", err)
    return NextResponse.json(
      { error: err?.message ?? "Profile created but session failed" },
      { status: 500 },
    )
  }
}
