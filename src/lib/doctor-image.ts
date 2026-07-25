// Demo portraits already uploaded to Cloudinary under the folder
// `evergreen/doctors`. These public_ids are used as graceful fallbacks for
// doctors that don't yet have a photo attached in the admin panel.
export const FALLBACK_DOCTOR_IMAGES = [
  "evergreen/doctors/doc-1",
  "evergreen/doctors/doc-2",
  "evergreen/doctors/doc-3",
  "evergreen/doctors/doc-4",
] as const

// Picks a deterministic fallback portrait for a doctor based on their name,
// so the same doctor always shows the same photo before an admin uploads one.
export function getDoctorImage(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i)
    hash |= 0
  }
  const index = Math.abs(hash) % FALLBACK_DOCTOR_IMAGES.length
  return FALLBACK_DOCTOR_IMAGES[index]
}

export function resolveDoctorImage(name: string, image?: string | null): string {
  return image && image.trim().length > 0 ? image : getDoctorImage(name)
}

// Slugifies a doctor name into a Cloudinary-safe public id segment, e.g.
// "Dr. Jane Doe" -> "dr-jane-doe".
export function slugifyDoctorName(name: string): string {
  return name
    .toLowerCase()
    .replace(/^dr\.?\s+/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}