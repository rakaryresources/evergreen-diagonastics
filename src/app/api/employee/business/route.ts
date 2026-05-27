import { NextResponse } from "next/server"
import { requireEmployeeFromRequest } from "@/lib/auth/rbac"
import { listBusinesses } from "@/lib/api/business-list"

export async function GET(request: Request) {
  try {
    requireEmployeeFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  return listBusinesses(request)
}
