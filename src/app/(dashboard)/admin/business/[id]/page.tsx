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
import { BusinessDetailView } from "@/components/business/business-detail-view"
import { BusinessForm } from "@/components/business/business-form"
import { businessCreateSchema, formatZodErrors } from "@/lib/validations/business"
import type { BusinessFull } from "@/lib/types/types"

const EMPTY_FORM = {
  name: "",
  type: "CORPORATE",
  gstNumber: "",
  contactPersonName: "",
  contactPhone: "",
  contactEmail: "",
  billingAddress1: "",
  billingAddress2: "",
  city: "",
  state: "",
  postalCode: "",
  creditLimit: "0",
}

export default function AdminBusinessDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const [business, setBusiness] = useState<BusinessFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<"view" | "edit">(
    searchParams.get("mode") === "edit" ? "edit" : "view"
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [statusToggling, setStatusToggling] = useState(false)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function enterEditMode() {
    setMode("edit")
  }

  function cancelEdit() {
    if (!business) return
    populateForm(business)
    setFieldErrors({})
    setMode("view")
  }

  function populateForm(b: BusinessFull) {
    setForm({
      name: b.name,
      type: b.type,
      gstNumber: b.gstNumber ?? "",
      contactPersonName: b.contactPersonName ?? "",
      contactPhone: b.contactPhone ?? "",
      contactEmail: b.contactEmail ?? "",
      billingAddress1: b.billingAddress1 ?? "",
      billingAddress2: b.billingAddress2 ?? "",
      city: b.city ?? "",
      state: b.state ?? "",
      postalCode: b.postalCode ?? "",
      creditLimit: b.creditLimit ?? "0",
    })
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/business/${id}`)
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(data?.error ?? "Failed to load business")
        }
        const data = await res.json()
        const b: BusinessFull = data.business
        setBusiness(b)
        populateForm(b)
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
    setFieldErrors({})

    const result = businessCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      return
    }

    setSaving(true)
    setError(null)
    try {
      const res = await fetch(`/api/admin/business/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to save")
      }
      toast.success("Business details saved successfully")
      router.push(`/admin/business/${id}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  async function handleToggleStatus() {
    if (!business) return
    setStatusToggling(true)
    try {
      const res = await fetch(`/api/admin/business/${id}/toggle-status`, { method: "POST" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to toggle status")
      }
      setBusiness((prev) => prev ? { ...prev, isActive: data.business.isActive } : prev)
      toast.success(`Business is now ${data.business.isActive ? "active" : "inactive"}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Toggle failed")
    } finally {
      setStatusToggling(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 rounded-md" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-6 w-56" />
              <Skeleton className="h-4 w-40" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-28 rounded-md" />
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-4 rounded-xl border p-4">
              <Skeleton className="h-5 w-32" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="flex flex-col gap-2">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-9 w-full rounded-lg" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (!business) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="w-fit">
          <ArrowLeft data-icon="inline-start" />Back
        </Button>
        <Alert variant="destructive">
          <AlertDescription>{error ?? "Business not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">{business.name}</h1>
            <p className="text-sm text-muted-foreground font-mono">{business.businessCode}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Switch
              size="sm"
              checked={business.isActive}
              onCheckedChange={handleToggleStatus}
              disabled={statusToggling}
              aria-label="Toggle business status"
            />
            <Badge variant={business.isActive ? "default" : "destructive"}>
              {business.isActive ? "Active" : "Inactive"}
            </Badge>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {mode === "view" ? (
        <BusinessDetailView
          business={business}
          onEdit={enterEditMode}
          onToggleStatus={handleToggleStatus}
          statusToggling={statusToggling}
          mode="admin"
        />
      ) : (
        <form onSubmit={handleSave} noValidate>
          <div className="flex flex-col gap-6">
            <BusinessForm form={form} setField={setField} errors={fieldErrors} />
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
