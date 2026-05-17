import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { retryOtp as retryMsg91Otp } from "@/lib/sms"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  b2b: "B2B_LOGIN",
} as const

function isDev() {
  return process.env.NODE_ENV !== "production"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "b2b" ? "b2b" : "patient"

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

  if (!isDev()) {
    if (!otpSession.providerTxnId) {
      return NextResponse.json(
        { error: "Invalid OTP session" },
        { status: 400 },
      )
    }

    const result = await retryMsg91Otp(otpSession.providerTxnId)

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 502 })
    }
  }

  const newExpiresAt = new Date(Date.now() + 5 * 60 * 1000)

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: {
      expiresAt: newExpiresAt,
      attempts: otpSession.attempts,
    },
  })

  return NextResponse.json({ ok: true })
}
