import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireEmployeeFromRequest } from "@/lib/auth/rbac"
import { generateUniqueCode, PREFIX_BUSINESS } from "@/lib/id-generator"
import { businessCreateSchema, formatZodErrors } from "@/lib/validations/business"

export async function POST(request: NextRequest) {
  let auth
  try {
    auth = requireEmployeeFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const employee = await prisma.employee.findFirst({
    where: { userId: auth.auth.id },
  })

  if (!employee) {
    return NextResponse.json(
      { error: "Employee profile not found" },
      { status: 404 },
    )
  }

  const body = await request.json()
  const result = businessCreateSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  const data = result.data

  if (data.contactPhone) {
    const existingPhone = await prisma.business.findFirst({
      where: { contactPhone: data.contactPhone },
    })
    if (existingPhone) {
      return NextResponse.json(
        { error: "A business with this phone number already exists" },
        { status: 409 },
      )
    }
  }

  if (data.contactEmail) {
    const existingEmail = await prisma.business.findFirst({
      where: { contactEmail: data.contactEmail },
    })
    if (existingEmail) {
      return NextResponse.json(
        { error: "A business with this email already exists" },
        { status: 409 },
      )
    }
  }

  const businessCode = await generateUniqueCode(
    PREFIX_BUSINESS,
    (code) => prisma.business.findUnique({ where: { businessCode: code } }),
  )

  const business = await prisma.business.create({
    data: {
      businessCode,
      name: data.name,
      type: data.type,
      gstNumber: data.gstNumber || null,
      contactPersonName: data.contactPersonName || null,
      contactPhone: data.contactPhone || null,
      contactEmail: data.contactEmail || null,
      billingAddress1: data.billingAddress1 || null,
      billingAddress2: data.billingAddress2 || null,
      city: data.city || null,
      state: data.state || null,
      postalCode: data.postalCode || null,
      creditLimit: data.creditLimit ? Number(data.creditLimit) : 0,
      createdByEmployeeId: employee.id,
    },
  })

  return NextResponse.json(
    {
      business: {
        id: business.id,
        businessCode: business.businessCode,
        name: business.name,
        type: business.type,
        isActive: business.isActive,
        createdAt: business.createdAt,
      },
    },
    { status: 201 },
  )
}