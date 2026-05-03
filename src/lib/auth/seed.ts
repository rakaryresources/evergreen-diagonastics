import { prisma } from "@/lib/db"
import { auth } from "./server"

export async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    console.warn("[seed] ADMIN_EMAIL or ADMIN_PASSWORD not set — skipping admin seed")
    return
  }

  const existing = await prisma.admin.findFirst({
    where: { email: adminEmail },
  })
  if (existing) return

  const existingUser = await prisma.user.findUnique({
    where: { email: adminEmail },
  })
  if (existingUser) return

  try {
    const createdUser = await auth.api.signUpEmail({
      body: {
        name: "Admin",
        email: adminEmail,
        password: adminPassword,
      },
    })

    if (!createdUser?.user?.id) {
      console.error("[seed] Failed to create admin user")
      return
    }

    await prisma.user.update({
      where: { id: createdUser.user.id },
      data: { role: "admin" },
    })

    await prisma.admin.create({
      data: {
        adminCode: "ADMIN-001",
        firstName: "Admin",
        lastName: "User",
        phone: "0000000000",
        email: adminEmail,
        userId: createdUser.user.id,
        isSuperAdmin: true,
      },
    })

    console.log("[seed] Admin account created successfully")
  } catch (err) {
    console.error("[seed] Admin seed failed:", err)
  }
}
