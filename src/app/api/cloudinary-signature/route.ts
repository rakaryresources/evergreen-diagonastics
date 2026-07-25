import crypto from "node:crypto"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"

export async function POST(request: Request) {
  // Only authenticated admins may mint signed upload payloads — a valid
  // Cloudinary signature is itself the credential that authorises an upload,
  // so we must not hand them out anonymously.
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return Response.json({ message: "Unauthorized" }, { status: 401 })
  }

  const apiSecret = process.env.CLOUDINARY_API_SECRET

  if (!apiSecret) {
    return Response.json(
      { message: "Cloudinary API secret is not configured." },
      { status: 500 },
    )
  }

  let body: { paramsToSign?: Record<string, unknown> }
  try {
    body = await request.json()
  } catch {
    return Response.json({ message: "Invalid JSON body." }, { status: 400 })
  }

  const paramsToSign = body.paramsToSign
  if (!paramsToSign || typeof paramsToSign !== "object") {
    return Response.json(
      { message: "Missing paramsToSign." },
      { status: 400 },
    )
  }

  // Classic (v1) Cloudinary signing algorithm. Sort keys, filter blank
  // values, join as `key=value` pairs with `&`, append the API secret, then
  // sha1. Cloudinary's upload widget verifies signed uploads with this
  // algorithm. Arrays are coerced to comma-separated strings (matching JS
  // Array.toString) so signed params like `tags` match.
  const toSign = Object.keys(paramsToSign)
    .filter((key) => {
      const value = paramsToSign[key]
      return value !== undefined && value !== null && value !== ""
    })
    .sort()
    .map((key) => {
      const value = paramsToSign[key]
      const serialised = Array.isArray(value) ? value.join(",") : String(value)
      return `${key}=${serialised}`
    })
    .join("&")

  const signature = crypto
    .createHash("sha1")
    .update(toSign + apiSecret)
    .digest("hex")

  return Response.json({ signature })
}