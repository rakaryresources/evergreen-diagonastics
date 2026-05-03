import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth/server"

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session?.user?.id || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const adminRecord = await prisma.admin.findUnique({
    where: { userId: session.user.id },
  })

  if (!adminRecord) {
    return NextResponse.json({ error: "Admin profile not found" }, { status: 404 })
  }

  const staff = await prisma.staff.update({
    where: { id },
    data: {
      status: "APPROVED",
      approvedByAdminId: adminRecord.id,
      approvedAt: new Date(),
    },
  })

  return NextResponse.json({ staff })
}
