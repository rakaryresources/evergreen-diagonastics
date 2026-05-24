import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(request: NextRequest) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const url = new URL(request.url)
  const phone = url.searchParams.get("phone")

  if (!phone) {
    return NextResponse.json({ error: "Phone parameter is required" }, { status: 400 })
  }

  try {
  const patients = await prisma.patient.findMany({
    where: { phone, deletedAt: null },
    select: {
      id: true,
      patientCode: true,
      firstName: true,
      middleName: true,
      lastName: true,
      phone: true,
      email: true,
      gender: true,
      status: true,
      addressLine1: true,
      addressLine2: true,
      city: true,
      state: true,
      postalCode: true,
      createdAt: true,
      familyMembers: {
        select: {
          id: true,
          role: true,
          familyId: true,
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
    orderBy: { createdAt: "asc" },
  })

  const hasExisting = patients.length > 0
  const hasFamily = patients.some((p) => p.familyMembers.length > 0)

  let existingFamilyId: string | null = null
  let existingFamilyCode: string | null = null
  let existingFamilyDisplayName: string | null = null

  if (hasFamily) {
    const firstWithFamily = patients.find((p) => p.familyMembers.length > 0)
    if (firstWithFamily) {
      const fm = firstWithFamily.familyMembers[0]
      existingFamilyId = fm.family.id
      existingFamilyCode = fm.family.familyCode
      existingFamilyDisplayName = fm.family.displayName
    }
  }

  return NextResponse.json({
    phone,
    exists: hasExisting,
    count: patients.length,
    patients: patients.map((p) => ({
      id: p.id,
      patientCode: p.patientCode,
      firstName: p.firstName,
      middleName: p.middleName,
      lastName: p.lastName,
      phone: p.phone,
      email: p.email,
      gender: p.gender,
      status: p.status,
      createdAt: p.createdAt,
      address: p.addressLine1
        ? {
            addressLine1: p.addressLine1,
            addressLine2: p.addressLine2,
            city: p.city,
            state: p.state,
            postalCode: p.postalCode,
          }
        : null,
    })),
    hasFamily,
    familyId: existingFamilyId,
    familyCode: existingFamilyCode,
    familyDisplayName: existingFamilyDisplayName,
  })
  } catch (err: any) {
    console.error("[admin/patients/check-phone] Error:", err)
    return NextResponse.json(
      { error: err?.message ?? "Failed to check phone" },
      { status: 500 },
    )
  }
}