import crypto from "node:crypto"

export function generateOtp(length = 6) {
  const min = 10 ** (length - 1)
  const max = 10 ** length - 1
  return String(Math.floor(min + Math.random() * (max - min + 1)))
}

export function generateOtpSalt() {
  return crypto.randomBytes(16).toString("hex")
}

export function hashOtp(otp: string, salt: string) {
  return crypto
    .createHash("sha256")
    .update(`${salt}:${otp}`)
    .digest("hex")
}

export function isOtpMatch(storedHash: string | null | undefined, otp: string, salt: string | null | undefined) {
  if (!storedHash || !salt) return false
  const candidate = hashOtp(otp, salt)
  return crypto.timingSafeEqual(Buffer.from(storedHash), Buffer.from(candidate))
}
