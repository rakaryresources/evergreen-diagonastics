"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Copy, Check, Mail, KeyRound } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { EmployeePersonalForm } from "@/components/employees/employee-personal-form"
import { EmployeeAddressForm } from "@/components/employees/employee-address-form"
import { employeeCreateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/employee"
import type { Credentials } from "@/lib/types/types"

const EMPTY_FORM = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "UNKNOWN" as const,
  title: "",
  dateOfBirth: "",
  bloodGroup: "",
  pincode: "",
  city: "",
  state: "",
  address: "",
}

export default function NewEmployeePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [credentials, setCredentials] = useState<Credentials | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const [copiedField, setCopiedField] = useState<"email" | "password" | null>(null)

  const handleCopy = useCallback(
    async (field: "email" | "password") => {
      if (!credentials) return
      try {
        await navigator.clipboard.writeText(credentials[field])
        setCopiedField(field)
        toast.success(`${field === "email" ? "Email" : "Password"} copied to clipboard`)
        setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000)
      } catch {
        toast.error("Failed to copy to clipboard")
      }
    },
    [credentials]
  )

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const result = employeeCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/admin/employees/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to create employee")
      }

      setCredentials(data.credentials)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  if (credentials) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <h1 className="text-xl font-bold tracking-tight">Employee Created</h1>
        </div>

        <div className="mx-auto flex max-w-md flex-col gap-4 rounded-xl border p-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold">Credentials Created</h2>
            <p className="text-sm text-muted-foreground">
              Share these credentials with the employee. The password won&apos;t be shown again.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Alert>
              <Mail className="size-4 text-muted-foreground" />
              <AlertDescription className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-muted-foreground font-medium">Email</span>
                  <p className="text-foreground truncate font-mono text-sm">{credentials.email}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleCopy("email")}
                  aria-label="Copy email"
                >
                  {copiedField === "email" ? (
                    <Check className="size-3.5 text-green-600" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </Button>
              </AlertDescription>
            </Alert>
            <Alert>
              <KeyRound className="size-4 text-muted-foreground" />
              <AlertDescription className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-muted-foreground font-medium">Password</span>
                  <p className="text-foreground truncate font-mono text-sm">{credentials.password}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => handleCopy("password")}
                  aria-label="Copy password"
                >
                  {copiedField === "password" ? (
                    <Check className="size-3.5 text-green-600" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </Button>
              </AlertDescription>
            </Alert>
          </div>

          <div className="flex items-center justify-center gap-2 mt-2">
            <Button variant="outline" onClick={() => router.push("/admin/employees")}>
              Back to Employees
            </Button>
            <Button onClick={() => {
              setCredentials(null)
              setForm({ ...EMPTY_FORM })
              setFieldErrors({})
            }}>
              Add Another Employee
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Add Employee</h1>
          <p className="text-sm text-muted-foreground">
            Fill in the employee details. A password will be auto-generated.
          </p>
        </div>
      </div>

      <form onSubmit={handleCreate} noValidate>
        <div className="flex flex-col gap-6">
          <EmployeePersonalForm
            title={form.title}
            firstName={form.firstName}
            middleName={form.middleName}
            lastName={form.lastName}
            email={form.email}
            phone={form.phone}
            gender={form.gender}
            dateOfBirth={form.dateOfBirth}
            bloodGroup={form.bloodGroup}
            onChange={setField}
            errors={fieldErrors}
          />

          <EmployeeAddressForm
            pincode={form.pincode}
            city={form.city}
            state={form.state}
            address={form.address}
            onChange={setField}
            errors={fieldErrors}
          />

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex items-center gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? <Spinner data-icon="inline-start" /> : <Save data-icon="inline-start" />}
              {loading ? "Creating..." : "Create Employee"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
