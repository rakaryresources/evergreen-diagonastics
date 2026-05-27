import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireBusinessFromRequest } from "@/lib/auth/rbac"
import { resolveProfile } from "@/lib/auth/rbac"
import {
  businessEmployeeUpdateSchema,
  formatZodErrors,
} from "@/lib/validations/business-employee"

function calculateAge(dob: Date): number {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  return age
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  let auth
  try {
    auth = requireBusinessFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const profile = await resolveProfile(auth.auth.id)
  if (!profile || profile.type !== "business") {
    return NextResponse.json({ error: "Business profile not found" }, { status: 404 })
  }

  const businessId = (profile.profile as { id: string }).id
  const { id } = await params

  const employee = await prisma.businessEmployee.findFirst({
    where: { id, businessId, deletedAt: null },
    include: {
      business: {
        select: { id: true, businessCode: true, name: true },
      },
    },
  })

  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  return NextResponse.json({
    employee: {
      id: employee.id,
      employeeCode: employee.employeeCode,
      firstName: employee.firstName,
      middleName: employee.middleName,
      lastName: employee.lastName,
      gender: employee.gender,
      dateOfBirth: employee.dateOfBirth?.toISOString() ?? null,
      age: employee.age,
      email: employee.email,
      designation: employee.designation,
      department: employee.department,
      status: employee.status,
      linkedPatientId: employee.linkedPatientId,
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
      business: employee.business,
    },
  })
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  let auth
  try {
    auth = requireBusinessFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const profile = await resolveProfile(auth.auth.id)
  if (!profile || profile.type !== "business") {
    return NextResponse.json({ error: "Business profile not found" }, { status: 404 })
  }

  const businessId = (profile.profile as { id: string }).id
  const { id } = await params

  const existing = await prisma.businessEmployee.findFirst({
    where: { id, businessId, deletedAt: null },
  })

  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  const body = await request.json()
  const result = businessEmployeeUpdateSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  const data = result.data

  if (data.employeeCode && data.employeeCode !== existing.employeeCode) {
    const codeConflict = await prisma.businessEmployee.findFirst({
      where: {
        businessId,
        employeeCode: data.employeeCode,
        deletedAt: null,
        id: { not: id },
      },
    })
    if (codeConflict) {
      return NextResponse.json(
        { error: "An employee with this code already exists in your business" },
        { status: 409 },
      )
    }
  }

  try {
    const updated = await prisma.businessEmployee.update({
      where: { id },
      data: {
        ...(data.firstName !== undefined ? { firstName: data.firstName } : {}),
        ...(data.middleName !== undefined ? { middleName: data.middleName || null } : {}),
        ...(data.lastName !== undefined ? { lastName: data.lastName } : {}),
        ...(data.gender !== undefined ? { gender: data.gender } : {}),
        ...(data.dateOfBirth !== undefined ? { dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : null, age: data.dateOfBirth ? calculateAge(new Date(data.dateOfBirth)) : null } : {}),

        ...(data.email !== undefined ? { email: data.email || null } : {}),
        ...(data.employeeCode !== undefined ? { employeeCode: data.employeeCode || null } : {}),
        ...(data.designation !== undefined ? { designation: data.designation || null } : {}),
        ...(data.department !== undefined ? { department: data.department || null } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
      },
    })

    return NextResponse.json({
      employee: {
        id: updated.id,
        employeeCode: updated.employeeCode,
        firstName: updated.firstName,
        middleName: updated.middleName,
        lastName: updated.lastName,
        gender: updated.gender,
        designation: updated.designation,
        department: updated.department,
        age: updated.age,
        email: updated.email,
        status: updated.status,
      },
    })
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
  let auth
  try {
    auth = requireBusinessFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const profile = await resolveProfile(auth.auth.id)
  if (!profile || profile.type !== "business") {
    return NextResponse.json({ error: "Business profile not found" }, { status: 404 })
  }

  const businessId = (profile.profile as { id: string }).id
  const { id } = await params

  const existing = await prisma.businessEmployee.findFirst({
    where: { id, businessId, deletedAt: null },
  })

  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  await prisma.businessEmployee.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}
