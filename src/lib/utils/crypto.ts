import crypto from "crypto"

const PASSWORD_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%"
const CODE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"

export function generatePassword(length = 16): string {
  return Array.from({ length }, () => PASSWORD_CHARS[crypto.randomInt(PASSWORD_CHARS.length)]).join("")
}

export function generateCode(prefix: string, length = 7): string {
  const body = Array.from({ length }, () => CODE_CHARS[crypto.randomInt(CODE_CHARS.length)]).join("")
  return `${prefix}${body}`
}

export async function generateUniqueCode<T>(
  prefix: string,
  checkUnique: (code: string) => Promise<T | null>,
  maxAttempts = 10,
): Promise<string> {
  for (let i = 0; i < maxAttempts; i++) {
    const code = generateCode(prefix)
    const existing = await checkUnique(code)
    if (!existing) return code
  }
  throw new Error(`Failed to generate unique code with prefix "${prefix}" after ${maxAttempts} attempts`)
}