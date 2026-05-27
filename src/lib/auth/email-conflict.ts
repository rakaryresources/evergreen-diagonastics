import { prisma } from "@/lib/db"
import { supabaseAdmin } from "@/lib/supabase/admin"

type EmailConflictResult = {
  conflict: false
} | {
  conflict: true
  entityType: "employee" | "patient" | "business" | "admin"
  existingAuthUserId?: string
  existingRole?: string
}

export async function checkEmailConflict(
  email: string,
  opts?: {
    excludeRole?: "employee" | "patient" | "business" | "admin"
    excludePatientId?: string
  },
): Promise<EmailConflictResult> {
  const { excludeRole, excludePatientId } = opts ?? {}

  const employee = await prisma.employee.findUnique({ where: { email } })
  if (employee && excludeRole !== "employee") {
    return { conflict: true, entityType: "employee" }
  }

  const patient = await prisma.patient.findFirst({
    where: { email, deletedAt: null, ...(excludePatientId ? { id: { not: excludePatientId } } : {}) },
  })
  if (patient && excludeRole !== "patient") {
    return { conflict: true, entityType: "patient" }
  }

  const business = await prisma.business.findFirst({ where: { contactEmail: email, deletedAt: null } })
  if (business && excludeRole !== "business") {
    return { conflict: true, entityType: "business" }
  }

  const admin = await prisma.admin.findFirst({ where: { email } })
  if (admin && excludeRole !== "admin") {
    return { conflict: true, entityType: "admin" }
  }

  try {
    const normalizedEmail = email.toLowerCase()
    let page = 1
    const perPage = 100
    while (true) {
      const { data } = await supabaseAdmin.auth.admin.listUsers({ page, perPage })
      if (!data?.users?.length) break
      const existingAuthUser = data.users.find(
        (u) => u.email?.toLowerCase() === normalizedEmail,
      )
      if (existingAuthUser) {
        const role = existingAuthUser.app_metadata?.role as string | undefined
        return {
          conflict: true,
          entityType: (role as "employee" | "patient" | "business" | "admin") ?? "patient",
          existingAuthUserId: existingAuthUser.id,
          existingRole: role,
        }
      }
      if (data.users.length < perPage) break
      page++
    }
  } catch (err) {
    console.error("Failed to check Supabase auth users for email conflict:", err)
  }

  return { conflict: false }
}

const ENTITY_LABELS: Record<string, string> = {
  employee: "An employee",
  patient: "A patient",
  business: "A business",
  admin: "An admin",
}

export function formatEmailConflictError(entityType: string): string {
  return `${ENTITY_LABELS[entityType] ?? "A user"} with this email address already exists. Please use a different email.`
}

