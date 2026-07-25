/**
 * One-off script: uploads a single demo doctor portrait from
 * `public/doctors/doc-<N>.png` into Cloudinary under the folder
 * `evergreen/doctors` with a stable public_id `evergreen/doctors/doc-<N>`.
 *
 * Idempotent: re-running overwrites the same asset via `overwrite: true`.
 *
 * USAGE
 *   bun ./scripts/upload-doctor-images.ts 1
 *   bun ./scripts/upload-doctor-images.ts 2
 *   bun ./scripts/upload-doctor-images.ts 3
 *   bun ./scripts/upload-doctor-images.ts 4
 *
 * Why one file per run: the `cloudinary` Node SDK, when run under Bun,
 * corrupts the signed multipart payload of the *second* signed upload done
 * in the same process, so Cloudinary rejects it as an unsigned request
 * ("Upload preset must be specified when using unsigned upload"). Launching
 * a fresh process per file sidesteps the bug.
 */
import { v2 as cloudinary } from "cloudinary"
import path from "node:path"

const cloudName = process.env.CLOUDINARY_CLOUD_NAME
const apiKey = process.env.CLOUDINARY_API_KEY
const apiSecret = process.env.CLOUDINARY_API_SECRET

if (!cloudName || !apiKey || !apiSecret) {
  console.error(
    "Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET. Add them to .env first.",
  )
  process.exit(1)
}

const index = process.argv[2]
if (!index || !["1", "2", "3", "4"].includes(index)) {
  console.error("Pass a doctor index 1-4, e.g. `bun ./scripts/upload-doctor-images.ts 1`")
  process.exit(1)
}

cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret })

const FOLDER = "evergreen/doctors"
const publicDir = path.resolve(process.cwd(), "public/doctors")
const file = `doc-${index}.png`
const publicId = `doc-${index}`
const filePath = path.join(publicDir, file)

async function main() {
  const result = await cloudinary.uploader.upload(filePath, {
    resource_type: "image",
    public_id: publicId,
    folder: FOLDER,
    unique_filename: false,
    overwrite: true,
  })

  // Cloudinary stores under `${FOLDER}/${publicId}`, e.g. `evergreen/doctors/doc-1`
  console.log(`✓ uploaded ${file} -> ${result.public_id} (${result.secure_url})`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})