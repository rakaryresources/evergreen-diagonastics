import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

function calculateAge(dob: Date): number {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
  return age
}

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

  const employee = await prisma.employee.findUnique({
    where: { id },
    include: {
      address: true,
    },
  })

  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  return NextResponse.json({
    employee: {
      ...employee,
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
      dateOfBirth: employee.dateOfBirth?.toISOString() ?? null,
      approvedAt: employee.approvedAt?.toISOString() ?? null,
      deletedAt: employee.deletedAt?.toISOString() ?? null,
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

  const existing = await prisma.employee.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  const body = await request.json()
  const {
    title, firstName, middleName, lastName, gender, dateOfBirth, bloodGroup,
    city, address, houseNo, whatsappNo,
  } = body

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null
  const age = parsedDob ? calculateAge(parsedDob) : null

  await prisma.$transaction(async (tx) => {
    await tx.employee.update({
      where: { id },
      data: {
        title: title ?? null,
        firstName: firstName ?? undefined,
        middleName: middleName ?? null,
        lastName: lastName ?? undefined,
        gender: gender ?? undefined,
        dateOfBirth: parsedDob,
        age,
        bloodGroup: bloodGroup ?? null,
      },
    })

    await tx.employeeAddress.upsert({
      where: { employeeId: id },
      create: {
        employeeId: id,
        city: city ?? null,
        address: address ?? null,
        houseNo: houseNo ?? null,
        whatsappNo: whatsappNo ?? null,
      },
      update: {
        city: city ?? null,
        address: address ?? null,
        houseNo: houseNo ?? null,
        whatsappNo: whatsappNo ?? null,
      },
    })
  })

  return NextResponse.json({ success: true })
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

  const existing = await prisma.employee.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  await prisma.$transaction(async (tx) => {
    await tx.employeeAddress.deleteMany({ where: { employeeId: id } })
    await tx.employee.delete({ where: { id } })
  })

  return NextResponse.json({ success: true })
}