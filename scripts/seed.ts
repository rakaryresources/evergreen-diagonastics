import { PrismaPg } from "@prisma/adapter-pg"
import { Pool } from "pg"
import { PrismaClient, InquiryStatus } from "../generated/prisma/client"
import { createAdmin } from "./create-admin"
import { doctorCatalog, labTestCatalog } from "../src/lib/public-catalog"

const prisma = new PrismaClient({
  adapter: new PrismaPg(new Pool({ connectionString: process.env.DATABASE_URL })),
  log: ["error", "warn"],
})

const currencyFormatter = new Intl.NumberFormat("en-IN")

async function seed() {
  console.log("Seeding database...")

  // ── Doctors — mapped from the public doctor catalog ──
  await prisma.doctor.deleteMany()
  await prisma.doctor.createMany({
    data: doctorCatalog.map((d, index) => ({
      name: d.name,
      specialty: d.department,
      experience: d.hospital,
      description: `Consultation fee Rs. ${currencyFormatter.format(d.mrp)}. Available at ${d.hospital}.`,
      hospital: d.hospital,
      fee: d.mrp,
      sortOrder: index + 1,
    })),
  })
  console.log(`Doctors seeded: ${doctorCatalog.length}`)

  // ── Tests (71) — mapped from the public lab test catalog ──
  await prisma.test.deleteMany()
  await prisma.test.createMany({
    data: labTestCatalog.map((t, index) => ({
      name: t.name,
      details: `Price Rs. ${currencyFormatter.format(t.price)}.`,
      category: t.category,
      price: t.price,
      sortOrder: index + 1,
    })),
  })
  console.log(`Tests seeded: ${labTestCatalog.length}`)

  // ── Admin user ──
  await createAdmin()

  // ── Inquiries (demo data over the last 14 days) ──
  await seedInquiries(prisma)

  console.log("Seed complete.")
  console.log(
    `Login at /login with ${process.env.ADMIN_EMAIL || "admin@evergreen.com"} / ${process.env.ADMIN_PASSWORD || "Admin@123"}`,
  )

  await prisma.$disconnect()
}

seed().catch(async (e) => {
  console.error(e)
  await prisma.$disconnect()
  process.exit(1)
})

// Deterministic PRNG so the seed is reproducible.
function mulberry32(seed: number) {
  let t = seed
  return function () {
    t |= 0
    t = (t + 0x6d2b79f5) | 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const FIRST_NAMES = [
  "Aarav", "Priya", "Rohan", "Ananya", "Vikram", "Sneha", "Karthik",
  "Meera", "Arjun", "Divya", "Sanjay", "Isha", "Naveen", "Pooja",
  "Rahul", "Kavya", "Manoj", "Swati", "Gaurav", "Reshma",
]
const LAST_NAMES = [
  "Sharma", "Iyer", "Nair", "Reddy", "Chatterjee", "Banerjee", "Rao",
  "Pillai", "Mehta", "Das", "Ghosh", "Menon", "Bose", "Sen",
]

const CHANNELS = ["Call", "WhatsApp", "Visit"] as const

async function seedInquiries(prisma: PrismaClient) {
  await prisma.inquiry.deleteMany()

  const serviceOptions: string[] = [
    ...doctorCatalog.slice(0, 12).map((d) => d.name),
    ...labTestCatalog.slice(0, 8).map((t) => `Lab Test: ${t.name}`),
  ]

  const rand = mulberry32(20260624)
  const NOW = Date.now()
  const DAY_MS = 24 * 60 * 60 * 1000
  const DAYS = 14
  const COUNT = 64

  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)]
  const dayOffset = () => Math.floor(rand() * DAYS) // 0 .. DAYS-1 (most recent)
  const statusFor = (daysAgo: number): InquiryStatus => {
    const r = rand()
    if (daysAgo <= 1) return r < 0.65 ? "NEW" : "CONTACTED"
    if (daysAgo <= 4)
      return r < 0.35 ? "NEW" : r < 0.75 ? "CONTACTED" : "BOOKED"
    return r < 0.5 ? "BOOKED" : "CLOSED"
  }

  const data = Array.from({ length: COUNT }, (_, i) => {
    const daysAgo = dayOffset()
    const createdAt = new Date(
      NOW - daysAgo * DAY_MS - Math.floor(rand() * DAY_MS),
    )
    const firstName = pick(FIRST_NAMES)
    const lastName = pick(LAST_NAMES)
    const name = `${firstName} ${lastName}`
    const phoneIndia = `+91 9${String(800000000 + Math.floor(rand() * 199999999)).slice(0, 9)}`
    const emailLocal = `${firstName}.${lastName}`.toLowerCase()
    const seq = i + 1
    return {
      fullName: name,
      phone: phoneIndia,
      email: `${emailLocal}${seq}@example.com`,
      serviceInterest: pick(serviceOptions),
      preferredChannel: pick(CHANNELS),
      preferredDate: rand() < 0.4 ? new Date(NOW + Math.floor(rand() * 21) * DAY_MS) : null,
      message: rand() < 0.5 ? `Looking for an appointment. Ref #${seq}.` : null,
      status: statusFor(daysAgo),
      createdAt,
      updatedAt: createdAt,
    }
  })

  await prisma.inquiry.createMany({ data })
  console.log(`Inquiries seeded: ${data.length}`)
}
