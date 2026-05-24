import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { generateUniqueCode, PREFIX_FAMILY } from "@/lib/id-generator"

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
    if (!member.patientId || typeof member.patientId !== "string") {
      return NextResponse.json({ error: "Each member must have a patientId" }, { status: 400 })
    }
    const patient = await prisma.patient.findUnique({ where: { id: member.patientId } })
    if (!patient) {
      return NextResponse.json(
        { error: `Patient ${member.patientId} not found` },
        { status: 404 },
      )
    }
  }

  const adminRecord = await prisma.admin.findFirst({
    where: { userId: auth.auth.id },
  })

  const familyCode = await generateUniqueCode(
    PREFIX_FAMILY,
    (code) => prisma.family.findUnique({ where: { familyCode: code } }),
  )

  const family = await prisma.family.create({
    data: {
      familyCode,
      displayName: displayName.trim(),
      createdByEmployeeId: adminRecord?.id ?? null,
    },
  })

  for (const member of members as Array<{ patientId: string; role: string }>) {
    await prisma.familyMember.create({
      data: {
        familyId: family.id,
        patientId: member.patientId,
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

  return NextResponse.json({ family: result }, { status: 201 })
}