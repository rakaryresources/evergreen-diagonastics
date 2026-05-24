import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(request: Request) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const duplicatePhones = await prisma.patient.groupBy({
    by: ["phone"],
    where: { deletedAt: null, phone: { not: "" } },
    having: { phone: { _count: { gt: 1 } } },
    orderBy: { _count: { phone: "desc" } },
  })

  type PatientRow = {
    id: string
    patientCode: string
    firstName: string
    middleName: string | null
    lastName: string
    phone: string
    email: string | null
    status: string
    createdAt: Date
  }

  const duplicateGroups: Array<{
    phone: string
    count: number
    patients: PatientRow[]
    hasFamily: boolean
    familyId: string | null
    familyCode: string | null
    familyDisplayName: string | null
  }> = []

  for (const { phone } of duplicatePhones) {
    const patients = await prisma.patient.findMany({
      where: { deletedAt: null, phone },
      select: {
        id: true,
        patientCode: true,
        firstName: true,
        middleName: true,
        lastName: true,
        phone: true,
        email: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    })

    if (patients.length < 2) continue

    const patientIds = patients.map((p) => p.id)

    const familyLinks = await prisma.familyMember.findMany({
      where: { patientId: { in: patientIds } },
      select: { familyId: true },
    })

    const familyIds = [...new Set(familyLinks.map((fl) => fl.familyId))]

    let familyId: string | null = null
    let familyCode: string | null = null
    let familyDisplayName: string | null = null

    if (familyIds.length > 0) {
      const family = await prisma.family.findUnique({
        where: { id: familyIds[0] },
        select: { id: true, familyCode: true, displayName: true },
      })
      if (family) {
        familyId = family.id
        familyCode = family.familyCode
        familyDisplayName = family.displayName
      }
    }

    duplicateGroups.push({
      phone,
      count: patients.length,
      patients,
      hasFamily: familyIds.length > 0,
      familyId,
      familyCode,
      familyDisplayName,
    })
  }

  duplicateGroups.sort((a, b) => {
    if (a.hasFamily === b.hasFamily) return b.count - a.count
    return a.hasFamily ? 1 : -1
  })

  return NextResponse.json({ duplicates: duplicateGroups })
}