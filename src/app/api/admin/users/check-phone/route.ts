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
  const customers = await prisma.customer.findMany({
    where: { phone, deletedAt: null },
    select: {
      id: true,
      customerCode: true,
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

  const hasExisting = customers.length > 0
  const hasFamily = customers.some((c) => c.familyMembers.length > 0)

  let existingFamilyId: string | null = null
  let existingFamilyCode: string | null = null
  let existingFamilyDisplayName: string | null = null

  if (hasFamily) {
    const firstWithFamily = customers.find((c) => c.familyMembers.length > 0)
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
    count: customers.length,
    customers: customers.map((c) => ({
      id: c.id,
      customerCode: c.customerCode,
      firstName: c.firstName,
      middleName: c.middleName,
      lastName: c.lastName,
      phone: c.phone,
      email: c.email,
      gender: c.gender,
      status: c.status,
      createdAt: c.createdAt,
      address: c.addressLine1
        ? {
            addressLine1: c.addressLine1,
            addressLine2: c.addressLine2,
            city: c.city,
            state: c.state,
            postalCode: c.postalCode,
          }
        : null,
    })),
    hasFamily,
    familyId: existingFamilyId,
    familyCode: existingFamilyCode,
    familyDisplayName: existingFamilyDisplayName,
  })
  } catch (err: any) {
    console.error("[admin/users/check-phone] Error:", err)
    return NextResponse.json(
      { error: err?.message ?? "Failed to check phone" },
      { status: 500 },
    )
  }
}