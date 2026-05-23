import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  const onboardingToken =
    typeof body?.onboardingToken === "string" ? body.onboardingToken.trim() : ""
  const audience = body?.audience === "b2b" ? "b2b" : "patient"

  if (!onboardingToken) {
    return NextResponse.json({ error: "Missing onboarding token" }, { status: 400 })
  }

  const otpSession = await prisma.otpSession.findUnique({
    where: { id: onboardingToken },
  })

  if (!otpSession || otpSession.status !== "VERIFIED" || otpSession.consumedAt) {
    return NextResponse.json(
      { error: "Invalid or expired onboarding session" },
      { status: 400 },
    )
  }

  if (otpSession.expiresAt < new Date()) {
    return NextResponse.json({ error: "Onboarding session expired" }, { status: 400 })
  }

  const phone = otpSession.phone

  try {
    let profileId: string
    let role: "customer" | "b2b"
    let existingUserId: string | null = null

    if (audience === "patient") {
      const customer = await prisma.customer.findFirst({ where: { phone } })
      if (!customer) {
        return NextResponse.json(
          { error: "Customer profile not found. Please complete onboarding first." },
          { status: 404 },
        )
      }
      profileId = customer.id
      role = "customer"
      existingUserId = customer.userId ?? null

      if (!existingUserId) {
        await prisma.customer.update({
          where: { id: customer.id },
          data: { userId: "" },
        })
      }
    } else {
      const business = await prisma.business.findFirst({ where: { contactPhone: phone } })
      if (!business) {
        return NextResponse.json(
          { error: "Business profile not found. Please complete onboarding first." },
          { status: 404 },
        )
      }
      profileId = business.id
      role = "b2b"
      existingUserId = business.userId ?? null

      if (!existingUserId) {
        await prisma.business.update({
          where: { id: business.id },
          data: { userId: "" },
        })
      }
    }

    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone,
      role,
      profileId,
      existingUserId,
    })

    if (audience === "patient") {
      await prisma.customer.update({
        where: { id: profileId },
        data: { userId: authUserId },
      })
    } else {
      await prisma.business.update({
        where: { id: profileId },
        data: { userId: authUserId },
      })
    }

    await prisma.otpSession.update({
      where: { id: onboardingToken },
      data: { consumedAt: new Date() },
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({ ok: true, role, ...tokens })
  } catch (err: any) {
    console.error("[session/establish] error:", err)
    return NextResponse.json(
      { error: err?.message ?? "Failed to establish session" },
      { status: 500 },
    )
  }
}
