import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  b2b: "B2B_LOGIN",
} as const

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const otp = typeof body?.otp === "string" ? body.otp.trim() : ""
  const audience = body?.audience === "b2b" ? "b2b" : "patient"

  if (!phone || !otp) {
    return NextResponse.json(
      { error: "Phone number and OTP are required" },
      { status: 400 },
    )
  }

  const otpSession = await prisma.otpSession.findFirst({
    where: {
      phone,
      purpose: purposeByAudience[audience],
      status: "PENDING",
      expiresAt: {
        gt: new Date(),
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  if (!otpSession) {
    return NextResponse.json({ error: "OTP expired or not found" }, { status: 400 })
  }

  if (otpSession.providerTxnId !== otp) {
    await prisma.otpSession.update({
      where: { id: otpSession.id },
      data: {
        attempts: { increment: 1 },
        status:
          otpSession.attempts + 1 >= otpSession.maxAttempts ? "FAILED" : "PENDING",
      },
    })

    return NextResponse.json({ error: "Invalid OTP" }, { status: 400 })
  }

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: {
      status: "VERIFIED",
      verifiedAt: new Date(),
    },
  })

  return NextResponse.json({ ok: true })
}
