import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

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
  const {
    name, type, gstNumber, contactPersonName, contactPhone, contactEmail,
    billingAddress1, billingAddress2, city, state, postalCode, creditLimit,
  } = body

  const updated = await prisma.business.update({
    where: { id },
    data: {
      name: name ?? undefined,
      type: type ?? undefined,
      gstNumber: gstNumber !== undefined ? (gstNumber || null) : undefined,
      contactPersonName: contactPersonName !== undefined ? (contactPersonName || null) : undefined,
      contactPhone: contactPhone !== undefined ? (contactPhone || null) : undefined,
      contactEmail: contactEmail !== undefined ? (contactEmail || null) : undefined,
      billingAddress1: billingAddress1 !== undefined ? (billingAddress1 || null) : undefined,
      billingAddress2: billingAddress2 !== undefined ? (billingAddress2 || null) : undefined,
      city: city !== undefined ? (city || null) : undefined,
      state: state !== undefined ? (state || null) : undefined,
      postalCode: postalCode !== undefined ? (postalCode || null) : undefined,
      creditLimit: creditLimit !== undefined ? creditLimit : undefined,
    },
  })

  return NextResponse.json({ success: true, business: updated })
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