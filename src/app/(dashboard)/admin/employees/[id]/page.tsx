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
import { EmployeePersonalForm } from "@/components/employees/employee-personal-form"
import { EmployeeAddressForm } from "@/components/employees/employee-address-form"
import { EmployeeCompensationForm } from "@/components/employees/employee-compensation-form"
import { EmployeeDocumentsForm } from "@/components/employees/employee-documents-form"
import { EmployeeDetailView } from "@/components/employees/employee-detail-view"
import { employeeUpdateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/employee"
import { calculateAgeFromDob } from "@/lib/utils/age"
import type { EmployeeFull } from "@/lib/types/types"

const EMPTY_FORM = {
  title: "", firstName: "", middleName: "", lastName: "", gender: "UNKNOWN" as const,
  dateOfBirth: "", bloodGroup: "",
  city: "", address: "", houseNo: "", whatsappNo: "",
  basicSalary: "", directAllowance: "", travellingAllowance: "",
  esiNo: "", pfNo: "", mediclaimNo: "", otherBenefits: "",
  paymentMode: "", bankName: "", accountNumber: "", ifscCode: "",
  offerLetter: "", joiningLetter: "", experienceLetter: "",
}

export default function EmployeeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const searchParams = useSearchParams()
  const [employee, setEmployee] = useState<EmployeeFull | null>(null)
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
    if (!employee) return
    const emp = employee
    const offerDoc = emp.documents?.find((d) => d.type === "OFFER_LETTER")
    const joinDoc = emp.documents?.find((d) => d.type === "JOINING_LETTER")
    const expDoc = emp.documents?.find((d) => d.type === "EXPERIENCE_LETTER")
    setForm({
      title: emp.title ?? "",
      firstName: emp.firstName,
      middleName: emp.middleName ?? "",
      lastName: emp.lastName,
      gender: emp.gender as typeof EMPTY_FORM.gender,
      dateOfBirth: emp.dateOfBirth ? emp.dateOfBirth.slice(0, 10) : "",
      bloodGroup: emp.bloodGroup ?? "",
      city: emp.address?.city ?? "",
      address: emp.address?.address ?? "",
      houseNo: emp.address?.houseNo ?? "",
      whatsappNo: emp.address?.whatsappNo ?? "",
      basicSalary: emp.compensation?.basicSalary ?? "",
      directAllowance: emp.compensation?.directAllowance ?? "",
      travellingAllowance: emp.compensation?.travellingAllowance ?? "",
      esiNo: emp.compensation?.esiNo ?? "",
      pfNo: emp.compensation?.pfNo ?? "",
      mediclaimNo: emp.compensation?.mediclaimNo ?? "",
      otherBenefits: emp.compensation?.otherBenefits ?? "",
      paymentMode: emp.compensation?.paymentMode ?? "",
      bankName: emp.compensation?.bankName ?? "",
      accountNumber: emp.compensation?.accountNumber ?? "",
      ifscCode: emp.compensation?.ifscCode ?? "",
      offerLetter: offerDoc?.url ?? "",
      joiningLetter: joinDoc?.url ?? "",
      experienceLetter: expDoc?.url ?? "",
    })
    setFieldErrors({})
    setMode("view")
  }

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/admin/employees/${id}`)
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(data?.error ?? "Failed to load employee")
        }
        const data = await res.json()
        const emp: EmployeeFull = data.employee
        setEmployee(emp)

        const offerDoc = emp.documents?.find((d) => d.type === "OFFER_LETTER")
        const joinDoc = emp.documents?.find((d) => d.type === "JOINING_LETTER")
        const expDoc = emp.documents?.find((d) => d.type === "EXPERIENCE_LETTER")

        setForm({
          title: emp.title ?? "",
          firstName: emp.firstName,
          middleName: emp.middleName ?? "",
          lastName: emp.lastName,
          gender: emp.gender as typeof EMPTY_FORM.gender,
          dateOfBirth: emp.dateOfBirth ? emp.dateOfBirth.slice(0, 10) : "",
          bloodGroup: emp.bloodGroup ?? "",
          city: emp.address?.city ?? "",
          address: emp.address?.address ?? "",
          houseNo: emp.address?.houseNo ?? "",
          whatsappNo: emp.address?.whatsappNo ?? "",
          basicSalary: emp.compensation?.basicSalary ?? "",
          directAllowance: emp.compensation?.directAllowance ?? "",
          travellingAllowance: emp.compensation?.travellingAllowance ?? "",
          esiNo: emp.compensation?.esiNo ?? "",
          pfNo: emp.compensation?.pfNo ?? "",
          mediclaimNo: emp.compensation?.mediclaimNo ?? "",
          otherBenefits: emp.compensation?.otherBenefits ?? "",
          paymentMode: emp.compensation?.paymentMode ?? "",
          bankName: emp.compensation?.bankName ?? "",
          accountNumber: emp.compensation?.accountNumber ?? "",
          ifscCode: emp.compensation?.ifscCode ?? "",
          offerLetter: offerDoc?.url ?? "",
          joiningLetter: joinDoc?.url ?? "",
          experienceLetter: expDoc?.url ?? "",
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

    const result = employeeUpdateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      setSaving(false)
      return
    }

    try {
      const res = await fetch(`/api/admin/employees/${id}`, {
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

      toast.success("Employee details saved successfully")
      router.push(`/admin/employees/${id}`)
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
      const res = await fetch(`/api/admin/employees/${id}/reset-password`, { method: "POST" })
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
    if (!employee) return
    setStatusToggling(true)
    try {
      const res = await fetch(`/api/admin/employees/${id}/toggle-status`, { method: "POST" })
      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to toggle status")
      }
      setEmployee((prev) => prev ? { ...prev, status: data.employee.status } : prev)
      toast.success(`Employee is now ${data.employee.status}`)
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

        {/* Content skeleton — mimics form sections */}
        <div className="flex flex-col gap-6">
          {/* Personal details section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-32" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>
          </div>

          {/* Address section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-28" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>
          </div>

          {/* Compensation section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-36" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
            </div>
          </div>

          {/* Documents section */}
          <div className="flex flex-col gap-4 rounded-xl border p-4">
            <Skeleton className="h-5 w-24" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-9 w-full rounded-lg" />
              </div>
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

  if (!employee) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="outline" size="sm" onClick={() => router.back()} className="w-fit">
          <ArrowLeft data-icon="inline-start" />Back
        </Button>
        <Alert variant="destructive">
          <AlertDescription>{error ?? "Employee not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const statusVariant = employee.status === "ACTIVE" ? "default" : employee.status === "SUSPENDED" ? "secondary" : "outline"
  const displayAge = employee.age ?? calculateAgeFromDob(employee.dateOfBirth)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              {employee.firstName} {employee.middleName ? `${employee.middleName} ` : ""}{employee.lastName}
            </h1>
            <p className="text-sm text-muted-foreground">
              {employee.email} · {employee.phone}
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
              checked={employee.status === "ACTIVE"}
              onCheckedChange={handleToggleStatus}
              disabled={statusToggling}
              aria-label="Toggle employee status"
            />
            <Badge variant={statusVariant}>{employee.status}</Badge>
          </div>
        </div>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {mode === "view" ? (
        <EmployeeDetailView employee={employee} onEdit={enterEditMode} mode="admin" />
      ) : (
        <form onSubmit={handleSave} noValidate>
          <div className="flex flex-col gap-6">
            <EmployeePersonalForm
              title={form.title}
              firstName={form.firstName}
              middleName={form.middleName}
              lastName={form.lastName}
              gender={form.gender}
              dateOfBirth={form.dateOfBirth}
              bloodGroup={form.bloodGroup}
              onChange={setField}
              errors={fieldErrors}
            />

            <EmployeeAddressForm
              city={form.city}
              address={form.address}
              houseNo={form.houseNo}
              whatsappNo={form.whatsappNo}
              onChange={setField}
              errors={fieldErrors}
            />

            <EmployeeCompensationForm
              basicSalary={form.basicSalary}
              directAllowance={form.directAllowance}
              travellingAllowance={form.travellingAllowance}
              esiNo={form.esiNo}
              pfNo={form.pfNo}
              mediclaimNo={form.mediclaimNo}
              otherBenefits={form.otherBenefits}
              paymentMode={form.paymentMode}
              bankName={form.bankName}
              accountNumber={form.accountNumber}
              ifscCode={form.ifscCode}
              onChange={setField}
              errors={fieldErrors}
            />

            <EmployeeDocumentsForm
              offerLetter={form.offerLetter}
              joiningLetter={form.joiningLetter}
              experienceLetter={form.experienceLetter}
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
              Share these new credentials with the employee.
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
