import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { employeeUpdateSchema, formatZodErrors } from "@/lib/validations/employee"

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

  const result = employeeUpdateSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  const parsedDob = result.data.dateOfBirth ? new Date(result.data.dateOfBirth) : null

  try {
    await prisma.$transaction(async (tx) => {
      await tx.employee.update({
        where: { id },
        data: {
          title: result.data.title ?? null,
          firstName: result.data.firstName,
          middleName: result.data.middleName ?? null,
          lastName: result.data.lastName,
          gender: result.data.gender,
          dateOfBirth: parsedDob,
          age: calculateAgeFromDob(parsedDob),
          bloodGroup: result.data.bloodGroup ?? null,
        },
      })

      await tx.employeeAddress.upsert({
        where: { employeeId: id },
        create: {
          employeeId: id,
          pincode: result.data.pincode ?? null,
          city: result.data.city ?? null,
          state: result.data.state ?? null,
          address: result.data.address ?? null,
        },
        update: {
          pincode: result.data.pincode ?? null,
          city: result.data.city ?? null,
          state: result.data.state ?? null,
          address: result.data.address ?? null,
        },
      })
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update employee" },
      { status: 500 },
    )
  }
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