import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import { PrismaClient } from "../generated/prisma/client"

const prisma = new PrismaClient({
  adapter: new PrismaPg(new Pool({ connectionString: process.env.DATABASE_URL })),
  log: ["error", "warn"],
})

async function seed() {
  console.log("Seeding database...")

  const adminEmail = process.env.ADMIN_EMAIL || "admin@evergreen.com"

  const existingDoctors = await prisma.doctor.count()
  if (existingDoctors === 0) {
    await prisma.doctor.createMany({
      data: [
        {
          name: "Dr. Anika Rao",
          specialty: "Internal Medicine",
          experience: "12 years",
          description: "Focused on fever, diabetes, hypertension, and preventive checkups for working adults.",
          sortOrder: 1,
        },
        {
          name: "Dr. Kabir Menon",
          specialty: "Radiology & Imaging",
          experience: "10 years",
          description: "Guides imaging recommendations and explains reports in simple, patient-friendly language.",
          sortOrder: 2,
        },
        {
          name: "Dr. Saira Nair",
          specialty: "Family Medicine",
          experience: "9 years",
          description: "Supports consultation bookings, chronic care follow-ups, and first-time patient guidance.",
          sortOrder: 3,
        },
      ],
    })
    console.log("Doctors seeded.")
  } else {
    console.log("Doctors already exist, skipping.")
  }

  const existingTests = await prisma.test.count()
  if (existingTests === 0) {
    await prisma.test.createMany({
      data: [
        {
          name: "Complete Blood Count",
          details: "Baseline screening for infections, anemia, and overall blood health.",
          category: "General",
          sortOrder: 1,
        },
        {
          name: "Thyroid Profile",
          details: "Checks T3, T4, and TSH values for fatigue, weight changes, and hormone balance.",
          category: "Hormones",
          sortOrder: 2,
        },
        {
          name: "Vitamin and Nutrition Panel",
          details: "Measures key deficiency markers that affect energy, recovery, and immunity.",
          category: "Nutrition",
          sortOrder: 3,
        },
        {
          name: "Full Body Health Package",
          details: "A bundled preventive workup for annual health tracking and doctor review.",
          category: "Packages",
          sortOrder: 4,
        },
      ],
    })
    console.log("Tests seeded.")
  } else {
    console.log("Tests already exist, skipping.")
  }

  console.log(`Seed complete. Create an admin user with: bun run scripts/create-admin.ts`)
  console.log(`Or sign up at /login and manually set the role in the database.`)

  await prisma.$disconnect()
}

seed().catch(async (e) => {
  console.error(e)
  await prisma.$disconnect()
  process.exit(1)
})