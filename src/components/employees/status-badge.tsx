import { Badge } from "@/components/ui/badge"

type StatusVariant = "ACTIVE" | "SUSPENDED" | "TERMINATED" | string

export function StatusBadge({ status }: { status: StatusVariant }) {
  const variant = status === "ACTIVE" ? "default" : status === "SUSPENDED" ? "secondary" : "outline"
  return <Badge variant={variant}>{status}</Badge>
}
