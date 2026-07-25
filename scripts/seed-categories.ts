import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import { PrismaClient } from "../generated/prisma/client"

const prisma = new PrismaClient({
  adapter: new PrismaPg(
    new Pool({ connectionString: process.env.DATABASE_URL })
  ),
})

const clinicCategories = [
  "CT Scan",
  "X-Ray",
  "Ultrasound (USG)",
  "Endoscopy",
  "Dental",
  "Cardiac Diagnostics",
  "Neuro-Diagnostics",
  "Pulmonary",
  "Gastrointestinal",
  "Urology",
  "Skin Treatment",
  "Footcare",
  "Hearing Tests",
]

const diagnosticsCategories = [
  "Blood Tests",
  "Diabetes",
  "Kidney Function",
  "Lipid Profile",
  "Liver Function",
  "Thyroid",
  "Hormones",
  "Infection Tests",
  "Vitamins",
  "Breath Tests",
  "Health Packages",
]

async function seed() {
  console.log("Seeding test categories...")

  for (let i = 0; i < clinicCategories.length; i++) {
    const name = clinicCategories[i]
    await prisma.testCategory.upsert({
      where: { name },
      update: { type: "CLINIC", sortOrder: i },
      create: { name, type: "CLINIC", sortOrder: i },
    })
    console.log(`  → ${name} (CLINIC)`)
  }

  for (let i = 0; i < diagnosticsCategories.length; i++) {
    const name = diagnosticsCategories[i]
    await prisma.testCategory.upsert({
      where: { name },
      update: { type: "DIAGNOSTICS", sortOrder: i },
      create: { name, type: "DIAGNOSTICS", sortOrder: i },
    })
    console.log(`  → ${name} (DIAGNOSTICS)`)
  }

  console.log("Done.")
}

seed()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
