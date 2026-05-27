import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireBusinessFromRequest } from "@/lib/auth/rbac"
import { resolveProfile } from "@/lib/auth/rbac"
import {
  businessEmployeeDeactivateSchema,
  formatZodErrors,
} from "@/lib/validations/business-employee"

export async function PATCH(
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
  const result = businessEmployeeDeactivateSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { error: "Validation failed", fields: formatZodErrors(result.error) },
      { status: 400 },
    )
  }

  const updated = await prisma.businessEmployee.update({
    where: { id },
    data: {
      status: result.data.status,
    },
  })

  return NextResponse.json({
    employee: {
      id: updated.id,
      status: updated.status,
    },
  })
}
