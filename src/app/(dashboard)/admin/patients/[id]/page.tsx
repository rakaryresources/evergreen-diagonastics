"use client"

import { useState, useEffect, use } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Save, X } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import { PatientPersonalForm } from "@/components/patients/patient-personal-form"
import { PatientAddressForm } from "@/components/patients/patient-address-form"
import { PatientDetailView } from "@/components/patients/patient-detail-view"
import { patientUpdateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/patient"
import type { PatientFull } from "@/lib/types/types"

const EMPTY_FORM = {
  firstName: "", middleName: "", lastName: "", gender: "UNKNOWN" as const,
  dateOfBirth: "", email: "", phone: "",
  addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "",
}

export default function PatientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const [patient, setPatient] = useState<PatientFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<"view" | "edit">(
    searchParams.get("mode") === "edit" ? "edit" : "view"
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [statusToggling, setStatusToggling] = useState(false)

  const [form, setForm] = useState({ ...EMPTY_FORM })

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function enterEditMode() {
    setFieldErrors({})
    setMode("edit")
  }

  function cancelEdit() {
    if (!patient) return
    const p = patient
    setForm({
      firstName: p.firstName,
      middleName: p.middleName ?? "",
      lastName: p.lastName,
      gender: p.gender as typeof EMPTY_FORM.gender,
      dateOfBirth: p.dateOfBirth ? p.dateOfBirth.slice(0, 10) : "",
      email: p.email ?? "",
      phone: p.phone,
      addressLine1: p.addressLine1 ?? "",
      addressLine2: p.addressLine2 ?? "",
      city: p.city ?? "",
      state: p.state ?? "",
      postalCode: p.postalCode ?? "",
    })
    setFieldErrors({})
    setMode("view")
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/patients/${id}`)
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(data?.error ?? "Failed to load patient")
        }
        const data = await res.json()
        const p: PatientFull = data.patient
        setPatient(p)
        setForm({
          firstName: p.firstName,
          middleName: p.middleName ?? "",
          lastName: p.lastName,
          gender: p.gender as typeof EMPTY_FORM.gender,
          dateOfBirth: p.dateOfBirth ? p.dateOfBirth.slice(0, 10) : "",
          email: p.email ?? "",
          phone: p.phone,
          addressLine1: p.addressLine1 ?? "",
          addressLine2: p.addressLine2 ?? "",
          city: p.city ?? "",
          state: p.state ?? "",
          postalCode: p.postalCode ?? "",
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError(null)
    setFieldErrors({})

    const result = patientUpdateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      setSaving(false)
      return
    }

    try {
      const res = await fetch(`/api/admin/patients/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(
          Object.entries(result.data).map(([k, v]) => [k, v || undefined])
        )),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to save")
      }

      toast.success("Patient details saved successfully")
      router.push(`/admin/patients/${id}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleStatus() {
    if (!patient) return
    setStatusToggling(true)
    try {
      const res = await fetch(`/api/admin/patients/${id}/toggle-status`, { method: "POST" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to toggle status")
      }
      setPatient((prev) => prev ? { ...prev, status: data.patient.status } : prev)
      toast.success(`Patient is now ${data.patient.status}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Toggle failed")
    } finally {
      setStatusToggling(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        {/* Header skeleton */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-md" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-56" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-32 rounded-md" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>

        {/* Content skeleton */}
        <div className="flex flex-col gap-6">
          {/* Personal details section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-32" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-9 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Address section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-28" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-9 w-full rounded-lg" />
                </div>
              ))}
            </div>
          </div>

          {/* Actions skeleton */}
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-28 rounded-md" />
            <Skeleton className="h-8 w-24 rounded-md" />
          </div>
        </div>
      </div>
    )
  }

  if (!patient) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="w-fit">
          <ArrowLeft data-icon="inline-start" />Back
        </Button>
        <Alert variant="destructive">
          <AlertDescription>{error ?? "Patient not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const statusVariant = patient.status === "ACTIVE" ? "default" : patient.status === "SUSPENDED" ? "secondary" : "outline"

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {patient.firstName} {patient.middleName ? `${patient.middleName} ` : ""}{patient.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">
              {patient.email} · {patient.phone}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Switch
              size="sm"
              checked={patient.status === "ACTIVE"}
              onCheckedChange={handleToggleStatus}
              disabled={statusToggling}
              aria-label="Toggle patient status"
            />
            <Badge variant={statusVariant}>{patient.status}</Badge>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {mode === "view" ? (
        <PatientDetailView patient={patient} onEdit={enterEditMode} mode="admin" />
      ) : (
        <form onSubmit={handleSave} noValidate>
          <div className="flex flex-col gap-6">
            <PatientPersonalForm
              firstName={form.firstName}
              middleName={form.middleName}
              lastName={form.lastName}
              gender={form.gender}
              dateOfBirth={form.dateOfBirth}
              email={form.email}
              phone={form.phone}
              onChange={setField}
              errors={fieldErrors}
            />

            <PatientAddressForm
              addressLine1={form.addressLine1}
              addressLine2={form.addressLine2}
              city={form.city}
              state={form.state}
              postalCode={form.postalCode}
              onChange={setField}
              errors={fieldErrors}
            />

            <div className="flex items-center gap-2">
              <Button type="submit" disabled={saving}>
                {saving ? <Spinner data-icon="inline-start" /> : <Save data-icon="inline-start" />}
                {saving ? "Saving..." : "Save Changes"}
              </Button>
              <Button type="button" variant="outline" onClick={cancelEdit}>
                <X data-icon="inline-start" />
                Cancel
              </Button>
            </div>
          </div>
        </form>
      )}

      </div>
  )
}
