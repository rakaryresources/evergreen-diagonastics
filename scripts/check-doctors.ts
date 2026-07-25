import { prisma } from "../src/lib/db"

async function main() {
  const doctors = await prisma.doctor.findMany({
    where: { isActive: true },
    select: { id: true, name: true, image: true },
    orderBy: { sortOrder: "asc" },
  })
  console.log("Doctors count:", doctors.length)
  doctors.forEach((d) => {
    console.log(JSON.stringify({ name: d.name, image: d.image }))
  })
  await prisma.$disconnect()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
