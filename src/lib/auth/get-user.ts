import { headers } from "next/headers"
import type { AppRole } from "./rbac"

export interface AuthUser {
  id: string
  email: string | null
  role: AppRole | null
  name: string | null
}

export async function getAuthUser(): Promise<AuthUser | null> {
  const headersList = await headers()
  const id = headersList.get("x-auth-user-id")
  if (!id) return null

  return {
    id,
    email: headersList.get("x-auth-user-email"),
    role: (headersList.get("x-auth-user-role") as AppRole) ?? null,
    name: headersList.get("x-auth-user-name"),
  }
}

export function getAuthUserFromRequest(request: Request): AuthUser | null {
  const id = request.headers.get("x-auth-user-id")
  if (!id) return null

  return {
    id,
    email: request.headers.get("x-auth-user-email"),
    role: (request.headers.get("x-auth-user-role") as AppRole) ?? null,
    name: request.headers.get("x-auth-user-name"),
  }
}