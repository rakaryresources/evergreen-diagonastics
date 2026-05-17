import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"

function generateBusinessCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let code = "BIZ"
  for (let i = 0; i < 7; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

const validBusinessTypes = ["CORPORATE", "INSURANCE", "HOSPITAL", "CLINIC", "LAB", "OTHER"] as const

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  const onboardingToken =
    typeof body?.onboardingToken === "string" ? body.onboardingToken.trim() : ""
  const name = typeof body?.name === "string" ? body.name.trim() : ""
  const type = typeof body?.type === "string" ? body.type : "OTHER"
  const gstNumber = typeof body?.gstNumber === "string" ? body.gstNumber.trim() : ""
  const contactPersonName =
    typeof body?.contactPersonName === "string" ? body.contactPersonName.trim() : ""
  const contactEmail =
    typeof body?.contactEmail === "string" ? body.contactEmail.trim() : ""
  const billingAddress1 =
    typeof body?.billingAddress1 === "string" ? body.billingAddress1.trim() : ""
  const billingAddress2 =
    typeof body?.billingAddress2 === "string" ? body.billingAddress2.trim() : ""
  const city = typeof body?.city === "string" ? body.city.trim() : ""
  const state = typeof body?.state === "string" ? body.state.trim() : ""
  const postalCode = typeof body?.postalCode === "string" ? body.postalCode.trim() : ""

  if (!name) {
    return NextResponse.json(
      { error: "Business name is required" },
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

  const existing = await prisma.business.findFirst({
    where: { contactPhone: otpSession.phone },
  })

  if (existing) {
    return NextResponse.json(
      { error: "A business with this phone number already exists" },
      { status: 409 },
    )
  }

  let businessCode = generateBusinessCode()
  while (await prisma.business.findUnique({ where: { businessCode } })) {
    businessCode = generateBusinessCode()
  }

  const safeType = validBusinessTypes.includes(type as (typeof validBusinessTypes)[number])
    ? (type as (typeof validBusinessTypes)[number])
    : "OTHER"

  const business = await prisma.business.create({
    data: {
      businessCode,
      name,
      type: safeType,
      gstNumber: gstNumber || null,
      contactPersonName: contactPersonName || null,
      contactPhone: otpSession.phone,
      contactEmail: contactEmail || null,
      billingAddress1: billingAddress1 || null,
      billingAddress2: billingAddress2 || null,
      city: city || null,
      state: state || null,
      postalCode: postalCode || null,
    },
  })

  try {
    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone: otpSession.phone,
      role: "b2b",
      profileId: business.id,
    })

    await prisma.business.update({
      where: { id: business.id },
      data: { userId: authUserId },
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({
      ok: true,
      business: {
        id: business.id,
        businessCode: business.businessCode,
        name: business.name,
        contactPhone: business.contactPhone,
      },
      redirectTo: "/b2b",
      ...tokens,
    })
  } catch (err: any) {
    console.error("[business/onboard] auth setup failed:", err)
    return NextResponse.json(
      { error: err?.message ?? "Profile created but session failed" },
      { status: 500 },
    )
  }
}
