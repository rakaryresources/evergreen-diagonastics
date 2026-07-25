import { auth } from "../src/lib/auth"

export async function createAdmin(opts?: {
  email?: string
  password?: string
  name?: string
}) {
  const email = opts?.email || process.env.ADMIN_EMAIL || "admin@evergreen.com"
  const password = opts?.password || process.env.ADMIN_PASSWORD || "Admin@123"
  const name = opts?.name || "Admin"

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    })

    console.log("✅ Admin user created:", email)
    return { created: true, email, result }
  } catch (error: any) {
    const msg: string = error?.message || String(error)
    if (msg.includes("already") || msg.includes("exists") || msg.includes("UNIQUE")) {
      console.log("ℹ️  Admin user already exists, skipping:", email)
      return { created: false, email }
    } else {
      console.error("❌ Error creating admin user:", msg)
      throw error
    }
  }
}

async function main() {
  await createAdmin()
  process.exit(0)
}

const isDirectRun = process.argv[1]?.endsWith("create-admin.ts")
if (isDirectRun) {
  main().catch(() => process.exit(1))
}