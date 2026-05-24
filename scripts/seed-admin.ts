import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import { PrismaClient } from "../generated/prisma/client"
import { createClient as createSupabaseAdmin } from "@supabase/supabase-js"
import { PREFIX_ADMIN } from "../src/lib/id-generator"

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 2,
})

const prisma = new PrismaClient({
  adapter: new PrismaPg(pool),
  log: ["error", "warn"],
})

async function seedAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL
  const adminPassword = process.env.ADMIN_PASSWORD

  if (!adminEmail || !adminPassword) {
    console.error("ADMIN_EMAIL and ADMIN_PASSWORD env vars are required")
    process.exit(1)
  }

  const supabaseAdmin = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  )

  const existing = await prisma.admin.findFirst({
    where: { email: adminEmail },
  })
  if (existing) {
    console.log("[seed] Admin exists in Prisma:", existing.email)

    const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers()
    const existingUser = existingUsers?.users?.find((u) => u.email === adminEmail)

    if (!existingUser) {
      console.error("[seed] Supabase auth user missing for admin")
      process.exit(1)
    }

    await supabaseAdmin.auth.admin.updateUserById(existingUser.id, {
      password: adminPassword,
      app_metadata: {
        role: "super_admin",
        authMethod: "EMAIL_PASSWORD",
      },
    })

    console.log("[seed] Supabase auth user synced for admin")
    process.exit(0)
  }

  const { data: authData, error: createError } = await supabaseAdmin.auth.admin.createUser({
    email: adminEmail,
    password: adminPassword,
    email_confirm: true,
    app_metadata: {
      role: "super_admin",
      authMethod: "EMAIL_PASSWORD",
    },
  })

  if (createError || !authData.user) {
    if (createError?.message?.includes("already been registered")) {
      console.log("[seed] Auth user already exists, linking to admin profile...")

      const { data: existingUsers } = await supabaseAdmin.auth.admin.listUsers()
      const existingUser = existingUsers?.users?.find((u) => u.email === adminEmail)

      if (existingUser) {
        await supabaseAdmin.auth.admin.updateUserById(existingUser.id, {
          app_metadata: {
            role: "super_admin",
            authMethod: "EMAIL_PASSWORD",
          },
        })

        await prisma.admin.create({
          data: {
            adminCode: `${PREFIX_ADMIN}001`,
            firstName: "Admin",
            lastName: "User",
            phone: "0000000000",
            email: adminEmail,
            userId: existingUser.id,
            isSuperAdmin: true,
          },
        })
        console.log("[seed] Admin profile linked to existing Supabase user")
      }
    } else {
      console.error("[seed] Failed to create admin user:", createError?.message)
      process.exit(1)
    }
    return
  }

  await prisma.admin.create({
    data: {
      adminCode: `${PREFIX_ADMIN}001`,
      firstName: "Admin",
      lastName: "User",
      phone: "0000000000",
      email: adminEmail,
      userId: authData.user.id,
      isSuperAdmin: true,
    },
  })

  console.log("[seed] Admin account created successfully")
}

seedAdmin()
  .catch((err) => {
    console.error("[seed] Failed:", err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
    await pool.end()
  })