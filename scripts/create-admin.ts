import { auth } from "../src/lib/auth"

async function createAdmin() {
  const email = process.env.ADMIN_EMAIL || "admin@evergreen.com"
  const password = process.env.ADMIN_PASSWORD || "Admin@123"
  const name = "Admin"

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email,
        password,
        name,
      },
    })

    console.log("Admin user created:", result)
  } catch (error: any) {
    if (error?.message?.includes("already") || error?.message?.includes("exists")) {
      console.log("Admin user already exists, skipping.")
    } else {
      console.error("Error creating admin user:", error?.message || error)
    }
  }

  process.exit(0)
}

createAdmin()