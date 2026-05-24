import { useState, useTransition } from "react"
import { Phone, Mail, Calendar, User, MapPin, Pencil, Heart } from "@/components/ui/icons"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { PatientAvatar } from "./patient-avatar"
import type { PatientFull } from "../../lib/types/types"

const roleLabel: Record<string, string> = {
  HEAD: "Head",
  SPOUSE: "Spouse",
  CHILD: "Child",
  PARENT: "Parent",
  GUARDIAN: "Guardian",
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

function getStatusBadgeVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "ACTIVE": return "default"
    case "SUSPENDED": return "destructive"
    default: return "outline"
  }
}

type Props = {
  patient: PatientFull
  onEdit?: () => void
  onToggleStatus?: (status: "ACTIVE" | "SUSPENDED") => void
  statusToggling?: boolean
  mode?: "admin" | "patient"
}

export function PatientDetailView({ patient, onEdit, onToggleStatus, statusToggling = false, mode = "patient" }: Props) {
  const [, startTransition] = useTransition()
  const hasAddress = patient.addressLine1 || patient.addressLine2 || patient.city || patient.state || patient.postalCode
  const handleToggleStatus = () => {
    startTransition(() => {
      onToggleStatus?.(patient.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE")
    })
  }

  const isAdmin = mode === "admin" && onToggleStatus
  const statusVariant = getStatusBadgeVariant(patient.status)

  return (
    <div className="flex flex-col gap-6">
      {/* Profile Card */}
      <Card className="overflow-hidden">
        {/* Banner */}
        <div className="h-36 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900" />
        <CardContent className="relative px-6 pb-6">
          {/* Avatar overlapping banner */}
          <div className="-mt-14 mb-4 flex items-end justify-between">
            <div className="rounded-full border-4 border-background bg-background">
<PatientAvatar
                 firstName={patient.firstName}
                 middleName={patient.middleName}
                 lastName={patient.lastName}
                size="lg"
              />
            </div>
            <div className="flex items-center gap-2">
              {isAdmin ? (
                <Switch
                  size="sm"
                  checked={patient.status === "ACTIVE"}
                  onCheckedChange={handleToggleStatus}
                  disabled={statusToggling}
                  aria-label="Toggle patient status"
                />
              ) : null}
              <Badge variant={statusVariant}>{patient.status}</Badge>
            </div>
          </div>

          {/* Name */}
          <div className="mb-4">
            <h2 className="text-xl font-bold tracking-tight">
              {patient.firstName} {patient.middleName ? `${patient.middleName} ` : ""}{patient.lastName}
            </h2>
            <p className="text-sm text-muted-foreground">
              {patient.patientCode}
            </p>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Phone className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium truncate">{patient.phone ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Mail className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium truncate">{patient.email ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Calendar className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="text-sm font-medium">{formatDate(patient.dateOfBirth) ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <User className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Age / Gender</p>
                <p className="text-sm font-medium">
                  {patient.age != null ? `${patient.age} yrs` : "\u2014"} {patient.gender && patient.gender !== "UNKNOWN" ? `\u00B7 ${patient.gender}` : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <Calendar className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Joined</p>
                <p className="text-sm font-medium">{formatDate(patient.createdAt) ?? "—"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-lg border p-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-muted">
                <MapPin className="size-4 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">City</p>
                <p className="text-sm font-medium truncate">{patient.city ?? "—"}</p>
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
              <Row label="Address line 1">{patient.addressLine1}</Row>
              <Row label="Address line 2">{patient.addressLine2}</Row>
              <Row label="City">{patient.city}</Row>
              <Row label="State">{patient.state}</Row>
              <Row label="Postal code">{patient.postalCode}</Row>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No address added yet.</p>
          )}
        </CardContent>
      </Card>

      {patient.families && patient.families.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="size-4" />
              Families
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3">
              {patient.families.map((fm) => (
                <div key={fm.id} className="flex items-center justify-between rounded-lg border p-3">
                  <div className="min-w-0">
                    <Link
                      href={`/admin/patients/families`}
                      className="text-sm font-medium text-primary hover:underline"
                    >
                      {fm.family.displayName}
                    </Link>
                    <p className="text-xs text-muted-foreground">{fm.family.familyCode}</p>
                  </div>
                  <Badge variant="secondary">{roleLabel[fm.role] ?? fm.role}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {onEdit && (
        <Button onClick={onEdit} className="w-fit ml-auto">
          <Pencil data-icon="inline-start" />
          Edit
        </Button>
      )}
    </div>
  )
}

