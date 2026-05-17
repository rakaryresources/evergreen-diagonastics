import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    requireAdminFromRequest(_request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const family = await prisma.family.findUnique({
    where: { id },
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

  if (!family) {
    return NextResponse.json({ error: "Family not found" }, { status: 404 })
  }

  return NextResponse.json({ family })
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

  const existing = await prisma.family.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Family not found" }, { status: 404 })
  }

  const body = await request.json()
  const { displayName, members } = body

  if (displayName) {
    await prisma.family.update({
      where: { id },
      data: { displayName },
    })
  }

  if (members && Array.isArray(members)) {
    await prisma.familyMember.deleteMany({ where: { familyId: id } })

    for (const member of members) {
      const customer = await prisma.customer.findUnique({ where: { id: member.customerId } })
      if (!customer) continue

      await prisma.familyMember.create({
        data: {
          familyId: id,
          customerId: member.customerId,
          role: member.role ?? "OTHER",
        },
      })
    }
  }

  const updated = await prisma.family.findUnique({
    where: { id },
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

  return NextResponse.json({ family: updated })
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

  const existing = await prisma.family.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Family not found" }, { status: 404 })
  }

  await prisma.family.delete({ where: { id } })

  return NextResponse.json({ success: true })
}