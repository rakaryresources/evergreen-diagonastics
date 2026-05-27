const AVATAR_COLORS = [
  "bg-rose-100 text-rose-700",
  "bg-sky-100 text-sky-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-violet-100 text-violet-700",
  "bg-pink-100 text-pink-700",
  "bg-cyan-100 text-cyan-700",
  "bg-lime-100 text-lime-700",
]

function hashName(name: string): number {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

function getInitials(firstName: string, middleName?: string | null, lastName?: string | null): string {
  const parts = [firstName]
  if (middleName) parts.push(middleName)
  if (lastName) parts.push(lastName)
  return parts
    .map((p) => p.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 3)
}

export type AvatarProps = {
  firstName: string
  middleName?: string | null
  lastName?: string | null
  size?: "sm" | "md" | "lg"
}

export function Avatar({ firstName, middleName, lastName, size = "sm" }: AvatarProps) {
  const initials = getInitials(firstName, middleName, lastName)
  const name = [firstName, middleName, lastName].filter(Boolean).join(" ")
  const colorIndex = hashName(name) % AVATAR_COLORS.length
  const sizeClass =
    size === "sm" ? "size-8 text-xs" : size === "md" ? "size-10 text-sm" : "size-20 text-2xl"

  return (
    <div
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium ${sizeClass} ${AVATAR_COLORS[colorIndex]}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}
