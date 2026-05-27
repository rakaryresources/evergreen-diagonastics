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
          patientId: true,
          patient: {
            select: {
              id: true,
              patientCode: true,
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

  const updated = await prisma.$transaction(async (tx) => {
    if (displayName) {
      await tx.family.update({
        where: { id },
        data: { displayName },
      })
    }

    if (members && Array.isArray(members) && members.length > 0) {
      const memberIds: string[] = members.map((m: { patientId: string }) => m.patientId)
      const validPatients = await tx.patient.findMany({
        where: { id: { in: memberIds } },
        select: { id: true },
      })
      const validPatientIds = new Set(validPatients.map((p) => p.id))

      await tx.familyMember.deleteMany({ where: { familyId: id } })

      for (const member of members) {
        if (!validPatientIds.has(member.patientId)) continue

        await tx.familyMember.create({
          data: {
            familyId: id,
            patientId: member.patientId,
            role: member.role ?? "OTHER",
          },
        })
      }
    }

    return tx.family.findUnique({
      where: { id },
      include: {
        members: {
          select: {
            id: true,
            role: true,
            patientId: true,
            patient: {
              select: {
                id: true,
                patientCode: true,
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