import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

function generateFamilyCode() {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
  let code = "FAM"
  for (let i = 0; i < 7; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

export async function POST(request: NextRequest) {
  let auth
  try {
    auth = requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const body = await request.json()
  const { displayName, members } = body

  if (!displayName || typeof displayName !== "string" || !displayName.trim()) {
    return NextResponse.json({ error: "Family name is required" }, { status: 400 })
  }

  if (!members || !Array.isArray(members) || members.length === 0) {
    return NextResponse.json({ error: "At least one member is required" }, { status: 400 })
  }

  for (const member of members) {
    if (!member.customerId || typeof member.customerId !== "string") {
      return NextResponse.json({ error: "Each member must have a customerId" }, { status: 400 })
    }
    const customer = await prisma.customer.findUnique({ where: { id: member.customerId } })
    if (!customer) {
      return NextResponse.json(
        { error: `Customer ${member.customerId} not found` },
        { status: 404 },
      )
    }
  }

  const adminRecord = await prisma.admin.findFirst({
    where: { userId: auth.auth.id },
  })

  let familyCode = generateFamilyCode()
  while (await prisma.family.findUnique({ where: { familyCode } })) {
    familyCode = generateFamilyCode()
  }

  const family = await prisma.family.create({
    data: {
      familyCode,
      displayName: displayName.trim(),
      createdByEmployeeId: adminRecord?.id ?? null,
    },
  })

  for (const member of members as Array<{ customerId: string; role: string }>) {
    await prisma.familyMember.create({
      data: {
        familyId: family.id,
        customerId: member.customerId,
        role: (member.role ?? "OTHER") as "HEAD" | "SPOUSE" | "CHILD" | "PARENT" | "GUARDIAN" | "OTHER",
      },
    })
  }

  const result = await prisma.family.findUnique({
    where: { id: family.id },
    include: {
      members: {
        select: {
          id: true,
          role: true,
          customerId: true,
          customer: {
            select: {
              id: true,
              customerCode: true,
              firstName: true,
              middleName: true,
              lastName: true,
              phone: true,
              email: true,
              status: true,
            },
          },
        },
      },
    },
  })

  return NextResponse.json({ family: result }, { status: 201 })
}