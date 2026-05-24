import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { checkEmailConflict, formatEmailConflictError } from "@/lib/auth/email-conflict"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const patient = await prisma.patient.findUnique({
    where: { id },
    include: {
      familyMembers: {
        select: {
          id: true,
          role: true,
          family: {
            select: {
              id: true,
              familyCode: true,
              displayName: true,
            },
          },
        },
      },
    },
  })

  if (!patient) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  const { familyMembers, ...patientData } = patient

  return NextResponse.json({
    patient: {
      ...patientData,
      createdAt: patientData.createdAt.toISOString(),
      updatedAt: patientData.updatedAt.toISOString(),
      dateOfBirth: patientData.dateOfBirth?.toISOString() ?? null,
      age: calculateAgeFromDob(patientData.dateOfBirth),
      deletedAt: patientData.deletedAt?.toISOString() ?? null,
      families: familyMembers.map((fm) => ({
        id: fm.id,
        role: fm.role,
        family: fm.family,
      })),
    },
  })
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const existing = await prisma.patient.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  const body = await request.json()
  const {
    firstName, middleName, lastName, gender, dateOfBirth,
    email, phone,
    addressLine1, addressLine2, city, state, postalCode,
  } = body

  if (email !== undefined && email !== existing.email) {
    if (email) {
      const conflict = await checkEmailConflict(email, { excludeRole: "patient", excludePatientId: id })
      if (conflict.conflict) {
        return NextResponse.json(
          { error: formatEmailConflictError(conflict.entityType) },
          { status: 409 },
        )
      }
    }
  }

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null

  const updated = await prisma.patient.update({
    where: { id },
    data: {
      firstName: firstName ?? undefined,
      middleName: middleName ?? null,
      lastName: lastName ?? undefined,
      gender: gender ?? undefined,
      dateOfBirth: parsedDob,
      age: calculateAgeFromDob(parsedDob),
      email: email ?? null,
      phone: phone ?? undefined,
      addressLine1: addressLine1 ?? null,
      addressLine2: addressLine2 ?? null,
      city: city ?? null,
      state: state ?? null,
      postalCode: postalCode ?? null,
    },
  })

  return NextResponse.json({ success: true, patient: updated })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const existing = await prisma.patient.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Patient not found" }, { status: 404 })
  }

  await prisma.patient.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  if (existing.userId) {
    try { await supabaseAdmin.auth.admin.deleteUser(existing.userId) } catch {}
  }

  return NextResponse.json({ success: true })
}