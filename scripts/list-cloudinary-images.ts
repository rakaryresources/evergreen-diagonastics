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

async function main() {
  // 1. Fetch all images from Cloudinary in the evergreen/doctors folder
  console.log("\n📡 Fetching images from Cloudinary folder: evergreen/doctors\n")

  let cloudinaryImages: { public_id: string; secure_url: string; created_at: string }[] = []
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
        secure_url: r.secure_url,
        created_at: r.created_at,
      })),
    )

    nextCursor = result.next_cursor
  } while (nextCursor)

  console.log(`✅ Found ${cloudinaryImages.length} image(s) in Cloudinary:\n`)
  cloudinaryImages.forEach((img, i) => {
    console.log(`  ${i + 1}. public_id: ${img.public_id}`)
    console.log(`     url: ${img.secure_url}`)
    console.log(`     created: ${img.created_at}`)
    console.log()
  })

  // 2. Fetch all doctors from the database
  console.log("\n🗄️  Fetching doctors from database\n")

  const doctors = await prisma.doctor.findMany({
    where: { isActive: true },
    select: { id: true, name: true, image: true },
    orderBy: { sortOrder: "asc" },
  })

  console.log(`✅ Found ${doctors.length} doctor(s) in database:\n`)

  const dbImageSet = new Set<string>()
  const matched: { name: string; dbImage: string | null; cloudinaryUrl: string | null }[] = []
  const unmatchedDb: { name: string; dbImage: string | null }[] = []
  const unmatchedCloudinary: typeof cloudinaryImages = []

  for (const doctor of doctors) {
    const cloudImg = cloudinaryImages.find((img) => img.public_id === doctor.image)
    if (cloudImg) {
      matched.push({
        name: doctor.name,
        dbImage: doctor.image,
        cloudinaryUrl: cloudImg.secure_url,
      })
      dbImageSet.add(doctor.image!)
    } else {
      unmatchedDb.push({ name: doctor.name, dbImage: doctor.image })
    }
  }

  for (const img of cloudinaryImages) {
    if (!dbImageSet.has(img.public_id)) {
      unmatchedCloudinary.push(img)
    }
  }

  // Summary
  console.log("📊 SUMMARY\n")

  console.log(`  • Doctors with images MATCHED in Cloudinary: ${matched.length}`)
  console.log(`  • Doctors with images NOT found in Cloudinary: ${unmatchedDb.filter((d) => d.dbImage).length}`)
  console.log(`  • Doctors with NO image (null/empty): ${unmatchedDb.filter((d) => !d.dbImage).length}`)
  console.log(`  • Cloudinary images NOT linked to any doctor: ${unmatchedCloudinary.length}`)

  if (matched.length > 0) {
    console.log("\n✅ MATCHED (image exists in both DB & Cloudinary):\n")
    matched.forEach((m) => {
      console.log(`  • ${m.name}`)
      console.log(`    DB image:     ${m.dbImage}`)
      console.log(`    Cloudinary:   ${m.cloudinaryUrl}`)
    })
  }

  const orphanedDb = unmatchedDb.filter((d) => d.dbImage)
  if (orphanedDb.length > 0) {
    console.log("\n⚠️  ORPHANED DB RECORDS (image set in DB but NOT found in Cloudinary):\n")
    orphanedDb.forEach((d) => {
      console.log(`  • ${d.name}`)
      console.log(`    DB image: ${d.dbImage}`)
    })
  }

  if (unmatchedCloudinary.length > 0) {
    console.log("\n☁️  UNLINKED CLOUDINARY IMAGES (exist in Cloudinary but NOT assigned to any doctor):\n")
    unmatchedCloudinary.forEach((img) => {
      console.log(`  • ${img.public_id}`)
      console.log(`    url: ${img.secure_url}`)
    })
  }

  const noImageDoctors = unmatchedDb.filter((d) => !d.dbImage)
  if (noImageDoctors.length > 0) {
    console.log(`\n📝 Doctors with NO image assigned (use fallback portraits): ${noImageDoctors.length}\n`)
    noImageDoctors.forEach((d) => {
      console.log(`  • ${d.name}`)
    })
  }

  await prisma.$disconnect()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
