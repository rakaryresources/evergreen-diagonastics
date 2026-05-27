import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { checkEmailConflict, formatEmailConflictError } from "@/lib/auth/email-conflict"
import { patientUpdateSchema, formatZodErrors } from "@/lib/validations/patient"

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

  const result = patientUpdateSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  if (result.data.email !== undefined && result.data.email !== existing.email) {
    if (result.data.email) {
      const conflict = await checkEmailConflict(result.data.email, { excludeRole: "patient", excludePatientId: id })
      if (conflict.conflict) {
        return NextResponse.json(
          { error: formatEmailConflictError(conflict.entityType) },
          { status: 409 },
        )
      }
    }
  }

  const parsedDob = result.data.dateOfBirth ? new Date(result.data.dateOfBirth) : null

  try {
    const updated = await prisma.patient.update({
      where: { id },
      data: {
        firstName: result.data.firstName,
        middleName: result.data.middleName ?? null,
        lastName: result.data.lastName,
        gender: result.data.gender,
        dateOfBirth: parsedDob,
        age: calculateAgeFromDob(parsedDob),
        email: result.data.email ?? null,
        phone: result.data.phone,
        addressLine1: result.data.addressLine1 ?? null,
        addressLine2: result.data.addressLine2 ?? null,
        city: result.data.city ?? null,
        state: result.data.state ?? null,
        postalCode: result.data.postalCode ?? null,
      },
    })

    return NextResponse.json({ success: true, patient: updated })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update patient" },
      { status: 500 },
    )
  }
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