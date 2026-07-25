import { v2 as cloudinary } from "cloudinary"
import { prisma } from "../src/lib/db"

const cloudName = process.env.CLOUDINARY_CLOUD_NAME
const apiKey = process.env.CLOUDINARY_API_KEY
const apiSecret = process.env.CLOUDINARY_API_SECRET

if (!cloudName || !apiKey || !apiSecret) {
  console.error(
    "Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET. Add them to .env first.",
  )
  process.exit(1)
}

cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })

// Fallback/demo images that should NOT be assigned to real doctors
const FALLBACK_IDS = new Set([
  "evergreen/doctors/doc-1",
  "evergreen/doctors/doc-2",
  "evergreen/doctors/doc-3",
  "evergreen/doctors/doc-4",
  "evergreen/doctors/doc-2-alone",
])

async function main() {
  const dryRun = process.argv.includes("--dry-run")

  console.log(dryRun ? "\n🔍 DRY RUN — no DB changes will be made\n" : "\n⚡ LIVE RUN — will update database\n")

  // 1. Fetch all images from Cloudinary
  let cloudinaryImages: { public_id: string; created_at: string }[] = []
  let nextCursor: string | undefined = undefined
  do {
    const result: any = await cloudinary.api.resources({
      type: "upload",
      prefix: "evergreen/doctors/",
      max_results: 500,
      next_cursor: nextCursor,
    })
    cloudinaryImages = cloudinaryImages.concat(
      result.resources.map((r: any) => ({
        public_id: r.public_id,
        created_at: r.created_at,
      })),
    )
    nextCursor = result.next_cursor
  } while (nextCursor)

  // 2. Filter out fallback images and already-linked images
  const doctors = await prisma.doctor.findMany({
    where: { isActive: true },
    select: { id: true, name: true, image: true },
    orderBy: { sortOrder: "asc" },
  })

  const linkedImageIds = new Set(doctors.map((d) => d.image).filter(Boolean))

  const availableImages = cloudinaryImages
    .filter((img) => !FALLBACK_IDS.has(img.public_id))
    .filter((img) => !linkedImageIds.has(img.public_id))
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())

  const doctorsWithoutImage = doctors
    .filter((d) => !d.image)
    .sort((a, b) => a.name.localeCompare(b.name))

  console.log(`Images available to assign: ${availableImages.length}`)
  console.log(`Doctors without image:      ${doctorsWithoutImage.length}\n`)

  if (availableImages.length === 0) {
    console.log("❌ No unlinked Cloudinary images available to assign.")
    await prisma.$disconnect()
    process.exit(0)
  }

  if (doctorsWithoutImage.length === 0) {
    console.log("✅ All doctors already have images.")
    await prisma.$disconnect()
    process.exit(0)
  }

  // 3. Build assignments: assign oldest image to first doctor (round-robin)
  const assignments: { doctorId: string; doctorName: string; publicId: string }[] = []

  for (let i = 0; i < doctorsWithoutImage.length; i++) {
    const doctor = doctorsWithoutImage[i]
    const image = availableImages[i % availableImages.length]
    assignments.push({
      doctorId: doctor.id,
      doctorName: doctor.name,
      publicId: image.public_id,
    })
  }

  console.log("📋 Proposed assignments:\n")
  assignments.forEach((a, i) => {
    console.log(`  ${String(i + 1).padStart(2)}. ${a.doctorName}`)
    console.log(`      → ${a.publicId}`)
  })

  // 4. Execute DB updates
  if (!dryRun) {
    console.log("\n📝 Updating database...\n")
    let updated = 0
    for (const a of assignments) {
      await prisma.doctor.update({
        where: { id: a.doctorId },
        data: { image: a.publicId },
      })
      updated++
    }
    console.log(`✅ Updated ${updated} doctor(s).`)
  } else {
    console.log("\n⏹️  Dry run complete. No changes made.")
    console.log("   Run without --dry-run to apply changes.\n")
  }

  await prisma.$disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
