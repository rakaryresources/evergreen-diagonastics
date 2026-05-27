import { NextRequest, NextResponse } from "next/server"

import { prisma } from "@/lib/db"
import { ensurePhoneAuthUser, createSupabaseSessionTokens } from "@/lib/auth/session"
import { generateUniqueCode, PREFIX_PATIENT, PREFIX_FAMILY } from "@/lib/id-generator"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { checkEmailConflict, formatEmailConflictError } from "@/lib/auth/email-conflict"

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  const onboardingToken =
    typeof body?.onboardingToken === "string" ? body.onboardingToken.trim() : ""
  const firstName = typeof body?.firstName === "string" ? body.firstName.trim() : ""
  const middleName = typeof body?.middleName === "string" ? body.middleName.trim() : ""
  const lastName = typeof body?.lastName === "string" ? body.lastName.trim() : ""
  const dateOfBirth = typeof body?.dateOfBirth === "string" ? body.dateOfBirth : null
  const gender = typeof body?.gender === "string" ? body.gender : "UNKNOWN"
  const email = typeof body?.email === "string" ? body.email.trim() : ""
  const addressLine1 = typeof body?.addressLine1 === "string" ? body.addressLine1.trim() : ""
  const addressLine2 = typeof body?.addressLine2 === "string" ? body.addressLine2.trim() : ""
  const city = typeof body?.city === "string" ? body.city.trim() : ""
  const state = typeof body?.state === "string" ? body.state.trim() : ""
  const postalCode = typeof body?.postalCode === "string" ? body.postalCode.trim() : ""

  if (!firstName || !lastName) {
    return NextResponse.json(
      { error: "First name and last name are required" },
      { status: 400 },
    )
  }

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

  if (!otpSession.phone) {
    return NextResponse.json({ error: "No phone number in session" }, { status: 400 })
  }

  const existing = await prisma.patient.findFirst({
    where: { phone: otpSession.phone },
  })

  if (existing) {
    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone: otpSession.phone,
      role: "patient",
      profileId: existing.id,
      existingUserId: existing.userId,
    })

    if (!existing.userId) {
      await prisma.patient.update({
        where: { id: existing.id },
        data: { userId: authUserId },
      })
    }

    await prisma.businessEmployee.updateMany({
      where: {
        phone: otpSession.phone,
        linkedPatientId: null,
      },
      data: { linkedPatientId: existing.id },
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({
      ok: true,
      existing: true,
      patient: {
        id: existing.id,
        patientCode: existing.patientCode,
        firstName: existing.firstName,
        lastName: existing.lastName,
        phone: existing.phone,
      },
      redirectTo: "/patient",
      ...tokens,
    })
  }

  if (email) {
    const emailCheck = await checkEmailConflict(email, { excludeRole: "patient" })
    if (emailCheck.conflict) {
      return NextResponse.json(
        { error: formatEmailConflictError(emailCheck.entityType) },
        { status: 409 },
      )
    }
  }

  let familyMember = false
  const duplicatePhoneCount = await prisma.patient.count({
    where: { phone: otpSession.phone },
  })
  if (duplicatePhoneCount > 0) {
    familyMember = true
  }

  let patientCode = await generateUniqueCode(PREFIX_PATIENT, (code) => prisma.patient.findUnique({ where: { patientCode: code } }))

  const validGenders = ["MALE", "FEMALE", "OTHER", "UNKNOWN"] as const
  const safeGender = validGenders.includes(gender as (typeof validGenders)[number])
    ? (gender as (typeof validGenders)[number])
    : "UNKNOWN"

  const patient = await prisma.patient.create({
    data: {
      patientCode,
      firstName,
      middleName: middleName || null,
      lastName,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : null,
      age: calculateAgeFromDob(dateOfBirth),
      gender: safeGender,
      phone: otpSession.phone,
      email: email || null,
      addressLine1: addressLine1 || null,
      addressLine2: addressLine2 || null,
      city: city || null,
      state: state || null,
      postalCode: postalCode || null,
    },
  })

  await prisma.otpSession.update({
    where: { id: otpSession.id },
    data: { patientId: patient.id },
  })

  if (familyMember) {
    const existingPatients = await prisma.patient.findMany({
      where: {
        phone: otpSession.phone,
        id: { not: patient.id },
      },
      include: { familyMembers: true },
    })

    let existingFamilyId: string | null = null

    for (const ep of existingPatients) {
      if (ep.familyMembers.length > 0) {
        existingFamilyId = ep.familyMembers[0].familyId
        break
      }
    }

    if (!existingFamilyId) {
      let newFamilyCode = await generateUniqueCode(PREFIX_FAMILY, (code) => prisma.family.findUnique({ where: { familyCode: code } }))

      const familyName = `${lastName} Family`
      const newFamily = await prisma.family.create({
        data: {
          familyCode: newFamilyCode,
          displayName: familyName,
        },
      })
      existingFamilyId = newFamily.id

      const headPatient = existingPatients[0]
      await prisma.familyMember.create({
        data: {
          familyId: existingFamilyId,
          patientId: headPatient.id,
          role: "HEAD",
        },
      })
    }

    await prisma.familyMember.create({
      data: {
        familyId: existingFamilyId,
        patientId: patient.id,
        role: "OTHER",
      },
    })
  }

  await prisma.businessEmployee.updateMany({
    where: {
      phone: otpSession.phone,
      linkedPatientId: null,
    },
    data: { linkedPatientId: patient.id },
  })

  try {
    const { authUserId, email, password } = await ensurePhoneAuthUser({
      phone: otpSession.phone,
      role: "patient",
      profileId: patient.id,
    })

    await prisma.patient.update({
      where: { id: patient.id },
      data: { userId: authUserId },
    })

    const tokens = await createSupabaseSessionTokens({ email, password })

    return NextResponse.json({
      ok: true,
      patient: {
        id: patient.id,
        patientCode: patient.patientCode,
        firstName: patient.firstName,
        lastName: patient.lastName,
        phone: patient.phone,
      },
      redirectTo: "/patient",
      ...tokens,
    })
  } catch (err: any) {
    console.error("[patient/onboard] auth setup failed:", err)
    return NextResponse.json(
      { error: err?.message ?? "Profile created but session failed" },
      { status: 500 },
    )
  }
}