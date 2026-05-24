import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { retryOtp as retryMsg91Otp } from "@/lib/sms"
import { generateOtp, generateOtpSalt, hashOtp } from "@/lib/otp"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  business: "BUSINESS_LOGIN",
} as const

function isDev() {
  return process.env.NODE_ENV !== "production" && process.env.FORCE_REAL_OTP !== "true"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "business" ? "business" : "patient"

  if (!phone) {
    return NextResponse.json(
      { error: "Phone number is required" },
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
    return NextResponse.json(
      { error: "No active OTP session. Please request a new OTP." },
      { status: 400 },
    )
  }

  let otpSalt: string | undefined
  let otpHash: string | undefined

  if (!isDev()) {
    console.log("[OTP] 📡 REAL MODE — resending OTP via MSG91")

    const result = await retryMsg91Otp(phone, "text")

    if ("error" in result) {
      console.error("[OTP] ❌ MSG91 retryOtp failed:", result.error)
      return NextResponse.json({ error: result.error }, { status: 502 })
    }

    console.log("[OTP] ✅ MSG91 retryOtp succeeded")
  } else {
    console.log("[OTP] 🔧 DEV MODE — skipping MSG91 retry, extending expiry locally")
    otpSalt = generateOtpSalt()
    otpHash = hashOtp("123456", otpSalt)
  }

  const newExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: {
      expiresAt: newExpiresAt,
      attempts: otpSession.attempts,
      ...(isDev() ? { otpSalt, otpHash } : {}),
    },
  })

  return NextResponse.json({ ok: true })
}