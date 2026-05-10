import { prisma } from "@/lib/db"
import { createClient as createSupabaseAdmin } from "@supabase/supabase-js"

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

  const supabaseAdmin = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

  const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers()
  const alreadyExists = existingUsers?.users?.some((u) => u.email === adminEmail)

  if (alreadyExists) {
    const user = existingUsers?.users?.find((u) => u.email === adminEmail)
    if (user) {
      await prisma.admin.create({
        data: {
          adminCode: "ADMIN-001",
          firstName: "Admin",
          lastName: "User",
          phone: "0000000000",
          email: adminEmail,
          userId: user.id,
          isSuperAdmin: true,
        },
      })
      console.log("[seed] Admin profile linked to existing Supabase user")
    }
    return
  }

  try {
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: adminEmail,
      password: adminPassword,
      email_confirm: true,
      user_metadata: {
        name: "Admin",
        role: "admin",
      },
    })

    if (error || !data.user) {
      console.error("[seed] Failed to create admin user:", error?.message)
      return
    }

    await prisma.admin.create({
      data: {
        adminCode: "ADMIN-001",
        firstName: "Admin",
        lastName: "User",
        phone: "0000000000",
        email: adminEmail,
        userId: data.user.id,
        isSuperAdmin: true,
      },
    })

    console.log("[seed] Admin account created successfully")
  } catch (err) {
    console.error("[seed] Admin seed failed:", err)
  }
}
