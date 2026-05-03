import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth/server"

export async function POST(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers })

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 })
  }

  const body = await request.json()
  const { firstName, middleName, lastName, phone } = body

  if (!firstName || !lastName || !phone) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    )
  }

  const existingStaff = await prisma.staff.findUnique({
    where: { phone },
  })

  if (existingStaff) {
    return NextResponse.json(
      { error: "A staff account with this phone already exists" },
      { status: 409 },
    )
  }

  await prisma.user.update({
    where: { id: session.user.id },
    data: { role: "staff" },
  })

  const staff = await prisma.staff.create({
    data: {
      firstName,
      middleName,
      lastName,
      phone,
      email: session.user.email!,
      userId: session.user.id,
      status: "PENDING",
    },
  })

  return NextResponse.json({ staff })
}
