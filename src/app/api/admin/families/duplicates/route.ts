import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(request: Request) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const duplicatePhones = await prisma.customer.groupBy({
    by: ["phone"],
    where: { deletedAt: null, phone: { not: "" } },
    having: { phone: { _count: { gt: 1 } } },
    orderBy: { _count: { phone: "desc" } },
  })

  type CustomerRow = {
    id: string
    customerCode: string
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
    customers: CustomerRow[]
    hasFamily: boolean
    familyId: string | null
    familyCode: string | null
    familyDisplayName: string | null
  }> = []

  for (const { phone } of duplicatePhones) {
    const customers = await prisma.customer.findMany({
      where: { deletedAt: null, phone },
      select: {
        id: true,
        customerCode: true,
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

    if (customers.length < 2) continue

    const customerIds = customers.map((c) => c.id)

    const familyLinks = await prisma.familyMember.findMany({
      where: { customerId: { in: customerIds } },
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
      count: customers.length,
      customers,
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