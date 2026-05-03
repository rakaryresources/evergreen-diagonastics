import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  b2b: "B2B_LOGIN",
} as const

function createOtp() {
  if (process.env.NODE_ENV !== "production") {
    return "123456"
  }

  return Math.floor(100000 + Math.random() * 900000).toString()
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "b2b" ? "b2b" : "patient"

  if (!phone) {
    return NextResponse.json({ error: "Phone number is required" }, { status: 400 })
  }

  const otp = createOtp()
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

  await prisma.otpSession.create({
    data: {
      phone,
      purpose: purposeByAudience[audience],
      provider: process.env.NODE_ENV === "production" ? "SMS" : "DEV",
      providerTxnId: otp,
      expiresAt,
    },
  })

  return NextResponse.json({
    ok: true,
    ...(process.env.NODE_ENV !== "production" ? { devOtp: otp } : {}),
  })
}
