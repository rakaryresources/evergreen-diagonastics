"use client"

import { useState, useEffect, use } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Save, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BusinessDetailView } from "@/components/business/business-detail-view"
import type { BusinessFull } from "@/lib/types/types"

const BUSINESS_TYPES = ["CORPORATE", "INSURANCE", "HOSPITAL", "CLINIC", "LAB", "OTHER"] as const

const typeLabel: Record<string, string> = {
  CORPORATE: "Corporate",
  INSURANCE: "Insurance",
  HOSPITAL: "Hospital",
  CLINIC: "Clinic",
  LAB: "Lab",
  OTHER: "Other",
}

const EMPTY_FORM = {
  name: "",
  type: "CORPORATE" as typeof BUSINESS_TYPES[number],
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

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function enterEditMode() {
    setMode("edit")
  }

  function cancelEdit() {
    if (!business) return
    populateForm(business)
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
    setSaving(true)
    setError(null)
    try {
      const res = await fetch(`/api/admin/business/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name || undefined,
          type: form.type,
          gstNumber: form.gstNumber || null,
          contactPersonName: form.contactPersonName || null,
          contactPhone: form.contactPhone || null,
          contactEmail: form.contactEmail || null,
          billingAddress1: form.billingAddress1 || null,
          billingAddress2: form.billingAddress2 || null,
          city: form.city || null,
          state: form.state || null,
          postalCode: form.postalCode || null,
          creditLimit: form.creditLimit || "0",
        }),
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
            <Card>
              <CardHeader>
                <CardTitle>Business Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name">Name *</Label>
                    <Input id="name" value={form.name} onChange={(e) => setField("name", e.target.value)} required />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="type">Type</Label>
                    <Select value={form.type} onValueChange={(v) => setField("type", v)}>
                      <SelectTrigger id="type"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {BUSINESS_TYPES.map((t) => (
                          <SelectItem key={t} value={t}>{typeLabel[t]}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="gstNumber">GSTIN</Label>
                    <Input id="gstNumber" value={form.gstNumber} onChange={(e) => setField("gstNumber", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contactPersonName">Contact Person</Label>
                    <Input id="contactPersonName" value={form.contactPersonName} onChange={(e) => setField("contactPersonName", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contactPhone">Phone</Label>
                    <Input id="contactPhone" value={form.contactPhone} onChange={(e) => setField("contactPhone", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="contactEmail">Email</Label>
                    <Input id="contactEmail" type="email" value={form.contactEmail} onChange={(e) => setField("contactEmail", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="creditLimit">Credit Limit (₹)</Label>
                    <Input id="creditLimit" type="number" value={form.creditLimit} onChange={(e) => setField("creditLimit", e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Billing Address</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <Label htmlFor="billingAddress1">Address Line 1</Label>
                    <Input id="billingAddress1" value={form.billingAddress1} onChange={(e) => setField("billingAddress1", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="billingAddress2">Address Line 2</Label>
                    <Input id="billingAddress2" value={form.billingAddress2} onChange={(e) => setField("billingAddress2", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" value={form.city} onChange={(e) => setField("city", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="state">State</Label>
                    <Input id="state" value={form.state} onChange={(e) => setField("state", e.target.value)} />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input id="postalCode" value={form.postalCode} onChange={(e) => setField("postalCode", e.target.value)} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center gap-2">
              <Button type="submit" disabled={saving}>
                <Save data-icon="inline-start" />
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