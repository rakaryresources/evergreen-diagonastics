import { useTransition } from "react"
import { Pencil, Phone, Mail, Building2, MapPin, Hash, IndianRupee, User } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import type { BusinessFull } from "@/lib/types/types"

const typeLabel: Record<string, string> = {
  CORPORATE: "Corporate",
  INSURANCE: "Insurance",
  HOSPITAL: "Hospital",
  CLINIC: "Clinic",
  LAB: "Lab",
  OTHER: "Other",
}

function Row({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm">{children ?? "—"}</span>
    </div>
  )
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return null
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric", month: "short", day: "numeric",
  })
}

type Props = {
  business: BusinessFull
  onEdit?: () => void
  onToggleStatus?: () => void
  statusToggling?: boolean
  mode?: "admin" | "employee"
}

export function BusinessDetailView({ business, onEdit, onToggleStatus, statusToggling = false, mode = "employee" }: Props) {
  const [, startTransition] = useTransition()
  const hasAddress = business.billingAddress1 || business.billingAddress2 || business.city || business.state || business.postalCode
  const isAdmin = mode === "admin" && onToggleStatus

  const handleToggleStatus = () => {
    startTransition(() => {
      onToggleStatus?.()
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Card */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-36 bg-gradient-to-r from-amber-600 via-amber-700 to-amber-900" />
        <CardContent className="relative px-6 pb-6">
          {/* Avatar overlapping banner */}
          <div className="-mt-14 mb-4 flex items-end justify-between">
            <div className="rounded-full border-4 border-background bg-background p-3">
              <Building2 className="size-12 text-amber-600" />
            </div>
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <Switch
                  size="sm"
                  checked={business.isActive}
                  onCheckedChange={handleToggleStatus}
                  disabled={statusToggling}
                  aria-label="Toggle business status"
                />
              ) : null}
              <Badge variant={business.isActive ? "default" : "destructive"}>
                {business.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>

          {/* Name & Code */}
          <div className="mb-4">
            <h2 className="text-xl font-bold tracking-tight">{business.name}</h2>
            <p className="text-sm font-mono text-muted-foreground">{business.businessCode}</p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Hash className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Business Code</p>
                <p className="text-sm font-medium truncate">{business.businessCode}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <User className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Contact Person</p>
                <p className="text-sm font-medium truncate">{business.contactPersonName ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Phone className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium truncate">{business.contactPhone ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Mail className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium truncate">{business.contactEmail ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <IndianRupee className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Credit Limit</p>
                <p className="text-sm font-medium">
                  {business.creditLimit != null ? `₹${Number(business.creditLimit).toLocaleString("en-IN")}` : "—"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Building2 className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">GSTIN</p>
                <p className="text-sm font-medium">{business.gstNumber ?? "—"}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {hasAddress && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="size-4" />
              Billing Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-1.5">
              {business.billingAddress1 && <p className="text-sm">{business.billingAddress1}</p>}
              {business.billingAddress2 && <p className="text-sm">{business.billingAddress2}</p>}
              <p className="text-sm">
                {[business.city, business.state].filter(Boolean).join(", ")}
                {business.postalCode ? ` — ${business.postalCode}` : ""}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col">
            <Row label="Type">{typeLabel[business.type] ?? business.type}</Row>
            <Row label="Created">{formatDate(business.createdAt) ?? "—"}</Row>
            <Row label="Last Updated">{formatDate(business.updatedAt) ?? "—"}</Row>
          </div>
        </CardContent>
      </Card>

      {onEdit && (
        <Button onClick={onEdit} className="w-fit ml-auto">
          <Pencil data-icon="inline-start" />
          Edit
        </Button>
      )}
    </div>
  )
}