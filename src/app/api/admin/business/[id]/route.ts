import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { businessCreateSchema, formatZodErrors } from "@/lib/validations/business"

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

  const business = await prisma.business.findUnique({
    where: { id },
  })

  if (!business) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 })
  }

  const { ...data } = business

  return NextResponse.json({
    business: {
      ...data,
      creditLimit: business.creditLimit.toString(),
      createdAt: business.createdAt.toISOString(),
      updatedAt: business.updatedAt.toISOString(),
      deletedAt: business.deletedAt?.toISOString() ?? null,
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

  const existing = await prisma.business.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 })
  }

  const body = await request.json()

  const result = businessCreateSchema.safeParse(body)
  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  try {
    const updated = await prisma.business.update({
      where: { id },
      data: {
        name: result.data.name,
        type: result.data.type,
        gstNumber: result.data.gstNumber || null,
        contactPersonName: result.data.contactPersonName || null,
        contactPhone: result.data.contactPhone || null,
        contactEmail: result.data.contactEmail || null,
        billingAddress1: result.data.billingAddress1 || null,
        billingAddress2: result.data.billingAddress2 || null,
        city: result.data.city || null,
        state: result.data.state || null,
        postalCode: result.data.postalCode || null,
        creditLimit: result.data.creditLimit || undefined,
      },
    })

    return NextResponse.json({ success: true, business: updated })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update business" },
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

  const existing = await prisma.business.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Business not found" }, { status: 404 })
  }

  await prisma.business.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}