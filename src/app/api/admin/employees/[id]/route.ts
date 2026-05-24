import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { calculateAgeFromDob } from "@/lib/utils/age"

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
      age: calculateAgeFromDob(employee.dateOfBirth),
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
    pincode, city, state, address,
  } = body

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null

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
        age: calculateAgeFromDob(parsedDob),
        bloodGroup: bloodGroup ?? null,
      },
    })

    await tx.employeeAddress.upsert({
      where: { employeeId: id },
      create: {
        employeeId: id,
        pincode: pincode ?? null,
        city: city ?? null,
        state: state ?? null,
        address: address ?? null,
      },
      update: {
        pincode: pincode ?? null,
        city: city ?? null,
        state: state ?? null,
        address: address ?? null,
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

  await prisma.employee.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}