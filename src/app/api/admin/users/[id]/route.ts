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

  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      familyMembers: {
        select: {
          id: true,
          role: true,
          family: {
            select: {
              id: true,
              familyCode: true,
              displayName: true,
            },
          },
        },
      },
    },
  })

  if (!customer) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const { familyMembers, ...customerData } = customer

  return NextResponse.json({
    user: {
      ...customerData,
      createdAt: customerData.createdAt.toISOString(),
      updatedAt: customerData.updatedAt.toISOString(),
      dateOfBirth: customerData.dateOfBirth?.toISOString() ?? null,
      deletedAt: customerData.deletedAt?.toISOString() ?? null,
      families: familyMembers.map((fm) => ({
        id: fm.id,
        role: fm.role,
        family: fm.family,
      })),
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

  const existing = await prisma.customer.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  const body = await request.json()
  const {
    firstName, middleName, lastName, gender, dateOfBirth,
    email, phone,
    addressLine1, addressLine2, city, state, postalCode,
  } = body

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null

  const updated = await prisma.customer.update({
    where: { id },
    data: {
      firstName: firstName ?? undefined,
      middleName: middleName ?? null,
      lastName: lastName ?? undefined,
      gender: gender ?? undefined,
      dateOfBirth: parsedDob,
      email: email ?? null,
      phone: phone ?? undefined,
      addressLine1: addressLine1 ?? null,
      addressLine2: addressLine2 ?? null,
      city: city ?? null,
      state: state ?? null,
      postalCode: postalCode ?? null,
    },
  })

  return NextResponse.json({ success: true, user: updated })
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

  const existing = await prisma.customer.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  await prisma.customer.update({
    where: { id },
    data: { deletedAt: new Date() },
  })

  return NextResponse.json({ success: true })
}