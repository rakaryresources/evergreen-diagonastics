import { NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth/server"

export async function GET(request: Request) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  const staff = await prisma.staff.findUnique({
    where: { userId: session.user.id },
  })

  if (!staff) {
    return NextResponse.json({ error: "Staff profile not found" }, { status: 404 })
  }

  return NextResponse.json(staff)
}
