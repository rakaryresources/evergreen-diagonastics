"use client"

import { useState, useEffect, use } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Copy, KeyRound, Save, X } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Skeleton } from "@/components/ui/skeleton"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { UserPersonalForm } from "@/components/users/user-personal-form"
import { UserAddressForm } from "@/components/users/user-address-form"
import { UserDetailView } from "@/components/users/user-detail-view"
import { userUpdateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/user"
import type { UserFull } from "@/lib/types/types"

const EMPTY_FORM = {
  firstName: "", middleName: "", lastName: "", gender: "UNKNOWN" as const,
  dateOfBirth: "", email: "", phone: "",
  addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "",
}

export default function UserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const [user, setUser] = useState<UserFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState<"view" | "edit">(
    searchParams.get("mode") === "edit" ? "edit" : "view"
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [resetDialogOpen, setResetDialogOpen] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)
  const [newCredentials, setNewCredentials] = useState<{ email: string; password: string } | null>(null)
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
    if (!user) return
    const u = user
    setForm({
      firstName: u.firstName,
      middleName: u.middleName ?? "",
      lastName: u.lastName,
      gender: u.gender as typeof EMPTY_FORM.gender,
      dateOfBirth: u.dateOfBirth ? u.dateOfBirth.slice(0, 10) : "",
      email: u.email ?? "",
      phone: u.phone,
      addressLine1: u.addressLine1 ?? "",
      addressLine2: u.addressLine2 ?? "",
      city: u.city ?? "",
      state: u.state ?? "",
      postalCode: u.postalCode ?? "",
    })
    setFieldErrors({})
    setMode("view")
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/users/${id}`)
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(data?.error ?? "Failed to load user")
        }
        const data = await res.json()
        const u: UserFull = data.user
        setUser(u)
        setForm({
          firstName: u.firstName,
          middleName: u.middleName ?? "",
          lastName: u.lastName,
          gender: u.gender as typeof EMPTY_FORM.gender,
          dateOfBirth: u.dateOfBirth ? u.dateOfBirth.slice(0, 10) : "",
          email: u.email ?? "",
          phone: u.phone,
          addressLine1: u.addressLine1 ?? "",
          addressLine2: u.addressLine2 ?? "",
          city: u.city ?? "",
          state: u.state ?? "",
          postalCode: u.postalCode ?? "",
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

    const result = userUpdateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      setSaving(false)
      return
    }

    try {
      const res = await fetch(`/api/admin/users/${id}`, {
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

      toast.success("User details saved successfully")
      router.push(`/admin/users/${id}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  async function handleResetPassword() {
    setResetLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/admin/users/${id}/reset-password`, { method: "POST" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to reset password")
      }
      setNewCredentials(data.credentials)
      setResetDialogOpen(true)
      toast.success("Password reset successfully")
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Reset failed")
    } finally {
      setResetLoading(false)
    }
  }

  function handleCopyPassword() {
    if (!newCredentials) return
    navigator.clipboard.writeText(newCredentials.password)
    toast.success("Password copied to clipboard")
  }

  async function handleToggleStatus() {
    if (!user) return
    setStatusToggling(true)
    try {
      const res = await fetch(`/api/admin/users/${id}/toggle-status`, { method: "POST" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to toggle status")
      }
      setUser((prev) => prev ? { ...prev, status: data.user.status } : prev)
      toast.success(`User is now ${data.user.status}`)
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
            <Skeleton className="size-9 rounded-md" />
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

  if (!user) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="w-fit">
          <ArrowLeft data-icon="inline-start" />Back
        </Button>
        <Alert variant="destructive">
          <AlertDescription>{error ?? "User not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const statusVariant = user.status === "ACTIVE" ? "default" : user.status === "SUSPENDED" ? "secondary" : "outline"

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {user.firstName} {user.middleName ? `${user.middleName} ` : ""}{user.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">
              {user.email} · {user.phone}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetPassword}
            disabled={resetLoading}
          >
            <KeyRound data-icon="inline-start" className="size-3.5" />
            {resetLoading ? "Resetting..." : "Reset Password"}
          </Button>
          <div className="flex items-center gap-2">
            <Switch
              size="sm"
              checked={user.status === "ACTIVE"}
              onCheckedChange={handleToggleStatus}
              disabled={statusToggling}
              aria-label="Toggle user status"
            />
            <Badge variant={statusVariant}>{user.status}</Badge>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {mode === "view" ? (
        <UserDetailView user={user} onEdit={enterEditMode} mode="admin" />
      ) : (
        <form onSubmit={handleSave} noValidate>
          <div className="flex flex-col gap-6">
            <UserPersonalForm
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

            <UserAddressForm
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

      <Dialog open={resetDialogOpen} onOpenChange={setResetDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Password Reset</DialogTitle>
            <DialogDescription>
              Share these new credentials with the user.
            </DialogDescription>
          </DialogHeader>
          {newCredentials && (
            <div className="flex flex-col gap-3">
              <Alert>
                <AlertDescription>
                  <strong>Email:</strong> {newCredentials.email}
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertDescription className="flex items-center justify-between gap-2">
                  <span>
                    <strong>Password:</strong> {newCredentials.password}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={handleCopyPassword}
                    aria-label="Copy password"
                  >
                    <Copy className="size-3.5" />
                  </Button>
                </AlertDescription>
              </Alert>
              <p className="text-sm text-muted-foreground">
                Copy this password now — it won&apos;t be shown again.
              </p>
              <Button onClick={() => setResetDialogOpen(false)} className="ml-auto w-fit">
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
