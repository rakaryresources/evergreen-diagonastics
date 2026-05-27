import { headers } from "next/headers"
import { prisma } from "@/lib/db"
import type { AuthUser } from "./get-user"

export type AppRole = "super_admin" | "admin" | "employee" | "business" | "patient"

export function getRole(user: { app_metadata?: Record<string, unknown> } | null): AppRole | null {
  const role = user?.app_metadata?.role as string | undefined
  if (
    role === "super_admin" ||
    role === "admin" ||
    role === "employee" ||
    role === "business" ||
    role === "patient"
  ) {
    return role
  }
  return null
}

export function isAdmin(role: string | null): boolean {
  return role === "admin" || role === "super_admin"
}

function requireRoleFromAuth(auth: AuthUser, allowed: AppRole | AppRole[]) {
  const allowedRoles = Array.isArray(allowed) ? allowed : [allowed]
  if (!auth.role || !allowedRoles.includes(auth.role)) {
    throw new Error("Forbidden")
  }
  return { auth, role: auth.role }
}

export async function requireRole(allowed: AppRole | AppRole[]) {
  const headersList = await headers()
  const auth: AuthUser = {
    id: headersList.get("x-auth-user-id") ?? "",
    email: headersList.get("x-auth-user-email"),
    role: (headersList.get("x-auth-user-role") as AppRole) ?? null,
    name: headersList.get("x-auth-user-name"),
  }

  if (!auth.id) throw new Error("Unauthorized")
  return requireRoleFromAuth(auth, allowed)
}

export async function requireAdmin() {
  return requireRole(["admin", "super_admin"])
}

export function requireRoleFromRequest(request: Request, allowed: AppRole | AppRole[]) {
  const id = request.headers.get("x-auth-user-id")
  const auth: AuthUser = {
    id: id ?? "",
    email: request.headers.get("x-auth-user-email"),
    role: (request.headers.get("x-auth-user-role") as AppRole) ?? null,
    name: request.headers.get("x-auth-user-name"),
  }

  if (!auth.id) throw new Error("Unauthorized")
  return requireRoleFromAuth(auth, allowed)
}

export function requireAdminFromRequest(request: Request) {
  return requireRoleFromRequest(request, ["admin", "super_admin"])
}

export function requireEmployeeFromRequest(request: Request) {
  return requireRoleFromRequest(request, ["employee"])
}

export function requireBusinessFromRequest(request: Request) {
  return requireRoleFromRequest(request, ["business"])
}

export async function resolveProfile(userId: string) {
  const [admin, employee, patient, business] = await Promise.all([
    prisma.admin.findFirst({ where: { userId } }),
    prisma.employee.findFirst({ where: { userId } }),
    prisma.patient.findFirst({ where: { userId } }),
    prisma.business.findFirst({ where: { userId } }),
  ])

  if (admin) {
    return {
      type: admin.isSuperAdmin ? ("super_admin" as const) : ("admin" as const),
      profile: admin,
    }
  }

  if (employee) return { type: "employee" as const, profile: employee }

  if (patient) return { type: "patient" as const, profile: patient }

  if (business) return { type: "business" as const, profile: business }

  return null
}