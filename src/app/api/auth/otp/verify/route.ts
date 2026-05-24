import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"
import { isOtpMatch } from "@/lib/otp"
import { verifyOtp } from "@/lib/sms"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  business: "BUSINESS_LOGIN",
} as const

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const otp = typeof body?.otp === "string" ? body.otp.trim() : ""
  const audience = body?.audience === "business" ? "business" : "patient"

  if (!phone || !otp) {
    return NextResponse.json(
      { error: "Phone number and OTP are required" },
      { status: 400 },
    )
  }

  const purpose = purposeByAudience[audience]

  const otpSession = await prisma.otpSession.findFirst({
    where: {
      phone,
      purpose,
      status: "PENDING",
      expiresAt: { gt: new Date() },
    },
    orderBy: { createdAt: "desc" },
  })

  if (!otpSession) {
    return NextResponse.json({ error: "OTP expired or not found" }, { status: 400 })
  }

  let verified = false
  if (otpSession.provider === "DEV") {
    verified = isOtpMatch(otpSession.otpHash, otp, otpSession.otpSalt)
    if (!verified) {
      console.log("[OTP] ❌ OTP verification failed locally")
    }
  } else {
    console.log("[OTP] 📡 REAL MODE — verifying OTP via MSG91")
    const result = await verifyOtp(phone, otp)
    if ("ok" in result && result.ok) {
      verified = true
    } else {
      const errorMsg = "error" in result ? result.error : "Invalid OTP"
      console.log("[OTP] ❌ OTP verification failed via MSG91:", errorMsg)
    }
  }

  if (!verified) {
    const newAttempts = otpSession.attempts + 1
    const failed = newAttempts >= otpSession.maxAttempts

    await prisma.otpSession.update({
      where: { id: otpSession.id },
      data: {
        attempts: newAttempts,
        status: failed ? "FAILED" : "PENDING",
        blockedUntil: failed ? new Date(Date.now() + 5 * 60 * 1000) : null,
      },
    })

    return NextResponse.json(
      {
        error: failed
          ? "Too many attempts. Please request a new OTP."
          : "Invalid OTP",
      },
      { status: 400 },
    )
  }

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: {
      status: "VERIFIED",
      verifiedAt: new Date(),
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
      console.error("[otp/verify] session establishment failed:", err)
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