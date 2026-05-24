"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { ExternalLink, Mail, Phone, Calendar } from "@/components/ui/icons"

import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { PatientAvatar } from "./patient-avatar"
import type { PatientSummary } from "../../lib/types/types"

const statusBadgeVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ACTIVE: "default",
  SUSPENDED: "destructive",
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric", month: "short", day: "numeric",
  })
}

function ProfileCard({ patient }: { patient: PatientSummary }) {
  return (
    <div className="group relative flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-sm transition-colors hover:bg-accent/40">
      <div className="flex items-start gap-4">
        <PatientAvatar
          firstName={patient.firstName}
          middleName={patient.middleName}
          lastName={patient.lastName}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold">
              {patient.firstName}
              {patient.middleName ? ` ${patient.middleName}` : ""}
              {" "}{patient.lastName}
            </h3>
            <Link
              href={`/admin/patients/${patient.id}`}
              className="shrink-0 text-muted-foreground hover:text-foreground"
              aria-label="View patient details"
            >
              <ExternalLink className="size-3.5" />
            </Link>
          </div>
          <Badge
            variant={statusBadgeVariant[patient.status] ?? "outline"}
            className="mt-1.5 text-[10px]"
          >
            {patient.status}
          </Badge>
        </div>
      </div>

      <div className="flex flex-col gap-1.5 text-xs text-muted-foreground">
        {patient.email && (
          <div className="flex items-center gap-1.5">
            <Mail className="size-3.5 shrink-0" />
            <span className="truncate">{patient.email}</span>
          </div>
        )}
        <div className="flex items-center gap-1.5">
          <Phone className="size-3.5 shrink-0" />
          <span>{patient.phone}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Calendar className="size-3.5 shrink-0" />
          <span>Joined {formatDate(patient.createdAt)}</span>
        </div>
      </div>
    </div>
  )
}

function ProfileSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
  )
}

export function PatientProfileGrid() {
  const [patients, setPatients] = useState<PatientSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPatients = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/admin/patients?limit=20`)
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to fetch patients")
      }
      const data = await res.json()
      setPatients(data.patients)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPatients()
  }, [fetchPatients])

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProfileSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4 text-sm text-destructive">
        {error}
      </div>
    )
  }

  if (patients.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center text-sm text-muted-foreground">
        No patients found.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {patients.map((patient) => (
        <ProfileCard key={patient.id} patient={patient} />
      ))}
    </div>
  )
}
