import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { verifyAccessToken } from "@/lib/sms"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  business: "BUSINESS_LOGIN",
} as const

function isDev() {
  return process.env.NODE_ENV !== "production" && process.env.FORCE_REAL_OTP !== "true"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const accessToken = typeof body?.accessToken === "string" ? body.accessToken.trim() : ""
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "business" ? "business" : "patient"

  if (!accessToken || !phone) {
    return NextResponse.json(
      { error: "Access token and phone number are required" },
      { status: 400 },
    )
  }

  const purpose = purposeByAudience[audience]

  if (!isDev()) {
    const result = await verifyAccessToken(accessToken)

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    const verifiedPhone = result.phone.replace(/\D/g, "")
    const requestedPhone = phone.replace(/\D/g, "")

    const isMatch =
      verifiedPhone === requestedPhone ||
      verifiedPhone.endsWith(requestedPhone) ||
      requestedPhone.endsWith(verifiedPhone)

    if (!isMatch) {
      console.error("[OTP Widget Verify] Phone mismatch:", { verifiedPhone, requestedPhone })
      return NextResponse.json(
        { error: "Verified phone number does not match requested phone number" },
        { status: 400 },
      )
    }
  }

  await prisma.otpSession.updateMany({
    where: {
      phone,
      purpose,
      status: "PENDING",
    },
    data: { status: "EXPIRED" },
  })

  const otpSession = await prisma.otpSession.create({
    data: {
      phone,
      purpose,
      provider: isDev() ? "DEV" : "MSG91_WIDGET",
      providerTxnId: accessToken.slice(0, 255),
      status: "VERIFIED",
      verifiedAt: new Date(),
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    },
  })

  let needsOnboarding = false
  let existingId: string | null = null

  if (audience === "patient") {
    const patient = await prisma.patient.findFirst({ where: { phone } })
    if (patient) {
      await prisma.otpSession.update({
        where: { id: otpSession.id },
        data: { patientId: patient.id },
      })
      existingId = patient.id
    } else {
      needsOnboarding = true
    }
  } else {
    const business = await prisma.business.findFirst({ where: { contactPhone: phone } })
    if (business) {
      existingId = business.id
    } else {
      needsOnboarding = true
    }
  }

  if (!needsOnboarding && existingId) {
    try {
      const role = audience === "patient" ? "patient" : "business"
      const { authUserId, email, password } = await ensurePhoneAuthUser({
        phone,
        role,
        profileId: existingId,
      })

      if (audience === "patient") {
        await prisma.patient.update({
          where: { id: existingId },
          data: { userId: authUserId },
        })
      } else {
        await prisma.business.update({
          where: { id: existingId },
          data: { userId: authUserId },
        })
      }

      await prisma.otpSession.update({
        where: { id: otpSession.id },
        data: { consumedAt: new Date() },
      })

      const tokens = await createSupabaseSessionTokens({ email, password })

      return NextResponse.json({
        ok: true,
        needsOnboarding: false,
        redirectTo: audience === "patient" ? "/patient" : "/business",
        ...tokens,
      })
    } catch (err: any) {
      return NextResponse.json(
        { error: err?.message ?? "Failed to create session" },
        { status: 500 },
      )
    }
  }

  return NextResponse.json({
    ok: true,
    needsOnboarding: true,
    existingId,
    onboardingToken: otpSession.id,
  })
}