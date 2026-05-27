import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireBusinessFromRequest } from "@/lib/auth/rbac"
import { resolveProfile } from "@/lib/auth/rbac"
import {
  businessEmployeeCreateSchema,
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

export async function GET(request: NextRequest) {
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

  const url = new URL(request.url)
  const statusFilter = url.searchParams.get("status")
  const search = url.searchParams.get("search")
  const page = Math.max(1, parseInt(url.searchParams.get("page") ?? "1", 10))
  const limit = Math.max(1, Math.min(100, parseInt(url.searchParams.get("limit") ?? "10", 10)))
  const skip = (page - 1) * limit

  const where = {
    businessId,
    deletedAt: null,
    ...(statusFilter && statusFilter !== "ALL" ? { status: statusFilter as "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED" } : {}),
    ...(search
      ? {
          OR: [
            { firstName: { contains: search, mode: "insensitive" as const } },
            { lastName: { contains: search, mode: "insensitive" as const } },
            { employeeCode: { contains: search, mode: "insensitive" as const } },
            { designation: { contains: search, mode: "insensitive" as const } },
            { department: { contains: search, mode: "insensitive" as const } },
          ],
        }
      : {}),
  }

  const [employees, total] = await Promise.all([
    prisma.businessEmployee.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
      select: {
        id: true,
        employeeCode: true,
        firstName: true,
        middleName: true,
        lastName: true,
        gender: true,
        designation: true,
        department: true,
        age: true,
        email: true,
        status: true,
      },
    }),
    prisma.businessEmployee.count({ where }),
  ])

  return NextResponse.json({
    employees: employees.map((e) => ({
      ...e,
    })),
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  })
}

export async function POST(request: NextRequest) {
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

  const body = await request.json()
  const result = businessEmployeeCreateSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  const data = result.data

  if (data.employeeCode) {
    const existingCode = await prisma.businessEmployee.findFirst({
      where: {
        businessId,
        employeeCode: data.employeeCode,
        deletedAt: null,
      },
    })
    if (existingCode) {
      return NextResponse.json(
        { error: "An employee with this employee code already exists in your business" },
        { status: 409 },
      )
    }
  }

  const dobDate = data.dateOfBirth ? new Date(data.dateOfBirth) : null

  const employee = await prisma.businessEmployee.create({
    data: {
      businessId,
      firstName: data.firstName,
      middleName: data.middleName || null,
      lastName: data.lastName,
      gender: data.gender,
      dateOfBirth: dobDate,
      age: dobDate ? calculateAge(dobDate) : null,
      email: data.email || null,
      employeeCode: data.employeeCode || null,
      designation: data.designation || null,
      department: data.department || null,
      addedById: auth.auth.id,
    },
  })

  return NextResponse.json(
    {
      employee: {
        id: employee.id,
        employeeCode: employee.employeeCode,
        firstName: employee.firstName,
        middleName: employee.middleName,
        lastName: employee.lastName,
        gender: employee.gender,
        designation: employee.designation,
        department: employee.department,
        age: employee.age,
        email: employee.email,
        status: employee.status,
      },
    },
    { status: 201 },
  )
}
