import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { sendOtp } from "@/lib/sms"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  b2b: "B2B_LOGIN",
} as const

function devOtp() {
  return "123456"
}

function isDev() {
  return process.env.NODE_ENV !== "production"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "b2b" ? "b2b" : "patient"

  if (!phone) {
    return NextResponse.json({ error: "Phone number is required" }, { status: 400 })
  }

  const purpose = purposeByAudience[audience]

  const blockedSession = await prisma.otpSession.findFirst({
    where: {
      phone,
      purpose,
      status: "FAILED",
      blockedUntil: { gt: new Date() },
    },
  })

  if (blockedSession) {
    const waitSeconds = Math.ceil(
      (blockedSession.blockedUntil!.getTime() - Date.now()) / 1000,
    )
    return NextResponse.json(
      {
        error: `Too many attempts. Please wait ${waitSeconds} seconds before requesting a new OTP.`,
      },
      { status: 429 },
    )
  }

  const expireOtpSessions = prisma.otpSession.updateMany({
    where: {
      phone,
      purpose,
      status: "PENDING",
    },
    data: { status: "EXPIRED" },
  })

  let provider = "DEV"
  let providerTxnId: string | null = null

  if (isDev()) {
    providerTxnId = devOtp()
  } else {
    const result = await sendOtp(phone)

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: 502 })
    }

    provider = "MSG91"
    providerTxnId = result.reqId
  }

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

  await expireOtpSessions

  await prisma.otpSession.create({
    data: {
      phone,
      purpose,
      provider,
      providerTxnId,
      expiresAt,
    },
  })

  return NextResponse.json({
    ok: true,
    ...(isDev() ? { devOtp: devOtp() } : {}),
  })
}
