import { useState, useTransition } from "react"
import { Pencil, Phone, Mail, Droplets, Calendar, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { calculateAgeFromDob } from "@/lib/utils/age"
import { EmployeeAvatar } from "./employee-avatar"
import type { EmployeeFull } from "../../lib/types/types"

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

function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "ACTIVE": return "default"
    case "SUSPENDED": return "destructive"
    case "TERMINATED": return "secondary"
    default: return "outline"
  }
}

type Props = {
  employee: EmployeeFull
  onEdit?: () => void
  onToggleStatus?: (status: "ACTIVE" | "SUSPENDED") => void
  statusToggling?: boolean
  mode?: "admin" | "employee"
}

export function EmployeeDetailView({ employee, onEdit, onToggleStatus, statusToggling = false, mode = "employee" }: Props) {
  const [, startTransition] = useTransition()
  const hasAddress = employee.address && (employee.address.city || employee.address.address || employee.address.houseNo || employee.address.whatsappNo)
  const hasCompensation = employee.compensation
  const displayAge = employee.age ?? calculateAgeFromDob(employee.dateOfBirth)

  const handleToggleStatus = () => {
    startTransition(() => {
      onToggleStatus?.(employee.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE")
    })
  }

  const isAdmin = mode === "admin" && onToggleStatus
  const statusVariant = getStatusBadgeVariant(employee.status)

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Card */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-36 bg-gradient-to-r from-green-600 via-green-700 to-green-900" />
        <CardContent className="relative px-6 pb-6">
          {/* Avatar overlapping banner */}
          <div className="-mt-14 mb-4 flex items-end justify-between">
            <div className="rounded-full border-4 border-background bg-background">
              <EmployeeAvatar
                firstName={employee.firstName}
                middleName={employee.middleName}
                lastName={employee.lastName}
                size="lg"
              />
            </div>
          <div className="flex items-center gap-2">
            {isAdmin ? (
              <Switch
                size="sm"
                checked={employee.status === "ACTIVE"}
                onCheckedChange={handleToggleStatus}
                disabled={statusToggling}
                aria-label="Toggle employee status"
              />
            ) : null}
            <Badge variant={statusVariant}>{employee.status}</Badge>
          </div>
          
          </div>

          {/* Name & Title */}
          <div className="mb-4">
            <h2 className="text-xl font-bold tracking-tight">
              {employee.firstName} {employee.middleName ? `${employee.middleName} ` : ""}{employee.lastName}
            </h2>
            {employee.title && (
              <p className="text-sm text-muted-foreground">{employee.title}</p>
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Phone className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium truncate">{employee.phone ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Mail className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium truncate">{employee.email ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Calendar className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="text-sm font-medium">{formatDate(employee.dateOfBirth) ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <User className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Age / Gender</p>
                <p className="text-sm font-medium">
                  {displayAge != null ? `${displayAge} yrs` : "—"} {employee.gender && employee.gender !== "UNKNOWN" ? `· ${employee.gender}` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Droplets className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Blood Group</p>
                <p className="text-sm font-medium">{employee.bloodGroup ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Calendar className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Joined</p>
                <p className="text-sm font-medium">{formatDate(employee.createdAt) ?? "—"}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Address</CardTitle>
        </CardHeader>
        <CardContent>
          {hasAddress ? (
            <div className="flex flex-col">
              <Row label="City">{employee.address?.city}</Row>
              <Row label="House No">{employee.address?.houseNo}</Row>
              <Row label="Address">{employee.address?.address}</Row>
              <Row label="WhatsApp">{employee.address?.whatsappNo}</Row>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No address added yet.</p>
          )}
        </CardContent>
      </Card>

      {mode === "admin" && (
        <Card>
          <CardHeader>
            <CardTitle>Compensation & Bank</CardTitle>
          </CardHeader>
          <CardContent>
            {hasCompensation ? (
              <div className="flex flex-col">
                <Row label="Basic salary">{employee.compensation?.basicSalary ? `₹${employee.compensation.basicSalary}` : undefined}</Row>
                <Row label="DA">{employee.compensation?.directAllowance ? `₹${employee.compensation.directAllowance}` : undefined}</Row>
                <Row label="TA">{employee.compensation?.travellingAllowance ? `₹${employee.compensation.travellingAllowance}` : undefined}</Row>
                <Row label="ESI No">{employee.compensation?.esiNo}</Row>
                <Row label="PF No">{employee.compensation?.pfNo}</Row>
                <Row label="Mediclaim No">{employee.compensation?.mediclaimNo}</Row>
                <Row label="Other benefits">{employee.compensation?.otherBenefits}</Row>
                <Row label="Payment mode">{employee.compensation?.paymentMode}</Row>
                <Row label="Bank name">{employee.compensation?.bankName}</Row>
                <Row label="Account No">{employee.compensation?.accountNumber}</Row>
                <Row label="IFSC">{employee.compensation?.ifscCode}</Row>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No compensation details added yet.</p>
            )}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Documents</CardTitle>
        </CardHeader>
        <CardContent>
          {employee.documents.length > 0 ? (
            <div className="flex flex-col">
              {employee.documents.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
                  <span className="text-xs text-muted-foreground">{doc.type.replace(/_/g, " ")}</span>
                  <span className="text-sm">
                    {doc.url ? (
                      <a href={doc.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                        View
                      </a>
                    ) : "—"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No documents uploaded yet.</p>
          )}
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
