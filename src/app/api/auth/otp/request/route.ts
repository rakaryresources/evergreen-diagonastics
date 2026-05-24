import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { sendOtp } from "@/lib/sms"
import { generateOtp, generateOtpSalt, hashOtp } from "@/lib/otp"

const purposeByAudience = {
  patient: "PATIENT_LOGIN",
  business: "BUSINESS_LOGIN",
} as const

function devOtp() {
  return "123456"
}

function isDev() {
  return process.env.NODE_ENV !== "production" && process.env.FORCE_REAL_OTP !== "true"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const phone = typeof body?.phone === "string" ? body.phone.trim() : ""
  const audience = body?.audience === "business" ? "business" : "patient"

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

  await expireOtpSessions

  if (isDev()) {
    const maskedPhone = phone.slice(-4).padStart(phone.length, "*")
    console.log("[OTP] 🔧 DEV MODE — using hardcoded OTP for", maskedPhone)
    const providerTxnId = devOtp()
    const otpSalt = generateOtpSalt()
    const otpHash = hashOtp(providerTxnId, otpSalt)
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

    await prisma.otpSession.create({
      data: {
        phone,
        purpose,
        provider: "DEV",
        otpSalt,
        otpHash,
        providerTxnId,
        expiresAt,
      },
    })

    return NextResponse.json({ ok: true, devOtp: devOtp() })
  }

  console.log("[OTP] 📡 REAL MODE — sending OTP via MSG91 direct API")

  const result = await sendOtp(phone)

  if ("error" in result) {
    console.error("[OTP] ❌ MSG91 sendOtp failed:", result.error)
    return NextResponse.json({ error: result.error }, { status: 502 })
  }

  const expiresAt = new Date(Date.now() + 5 * 60 * 1000)

  await prisma.otpSession.create({
    data: {
      phone,
      purpose,
      provider: "MSG91",
      ...(result.reqId ? { providerTxnId: result.reqId.slice(0, 255) } : {}),
      expiresAt,
    },
  })

  return NextResponse.json({ ok: true })
}