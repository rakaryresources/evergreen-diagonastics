"use client"

import { useState } from "react"
import { Spinner } from "@/components/ui/spinner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  businessEmployeeCreateSchema,
  formatZodErrors,
} from "@/lib/validations/business-employee"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreated: () => void
}

const EMPTY_FORM = {
  firstName: "",
  middleName: "",
  lastName: "",
  gender: "UNKNOWN" as const,
  dateOfBirth: "",
  email: "",
  employeeCode: "",
  designation: "",
  department: "",
}

export function BusinessEmployeeAddDialog({ open, onOpenChange, onCreated }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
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

  function reset() {
    setForm({ ...EMPTY_FORM })
    setError(null)
    setFieldErrors({})
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) reset()
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const payload = {
      firstName: form.firstName,
      middleName: form.middleName || undefined,
      lastName: form.lastName,
      gender: form.gender,
      dateOfBirth: form.dateOfBirth || undefined,
      email: form.email || undefined,
      employeeCode: form.employeeCode || undefined,
      designation: form.designation || undefined,
      department: form.department || undefined,
    }

    const result = businessEmployeeCreateSchema.safeParse(payload)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/business/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to add employee")
      }

      reset()
      onCreated()
      onOpenChange(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const err = (name: string) => fieldErrors[name] ?? undefined

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <form onSubmit={handleSubmit} noValidate>
          <DialogHeader>
            <DialogTitle>Add Employee</DialogTitle>
            <DialogDescription>
              Add a new employee to your business. Only business-specific fields are managed here.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="mt-4">
            <div className="grid grid-cols-3 gap-2">
              <Field data-invalid={!!err("firstName")}>
                <FieldLabel htmlFor="be-firstName">First name *</FieldLabel>
                <Input
                  id="be-firstName"
                  value={form.firstName}
                  onChange={(e) => setField("firstName", e.target.value)}
                  placeholder="Rahul"
                  aria-invalid={!!err("firstName")}
                />
                {err("firstName") && <FieldError>{err("firstName")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("middleName")}>
                <FieldLabel htmlFor="be-middleName">Middle</FieldLabel>
                <Input
                  id="be-middleName"
                  value={form.middleName}
                  onChange={(e) => setField("middleName", e.target.value)}
                  placeholder="(optional)"
                />
                {err("middleName") && <FieldError>{err("middleName")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("lastName")}>
                <FieldLabel htmlFor="be-lastName">Last name *</FieldLabel>
                <Input
                  id="be-lastName"
                  value={form.lastName}
                  onChange={(e) => setField("lastName", e.target.value)}
                  placeholder="Sharma"
                  aria-invalid={!!err("lastName")}
                />
                {err("lastName") && <FieldError>{err("lastName")}</FieldError>}
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Field data-invalid={!!err("gender")}>
                <FieldLabel>Gender</FieldLabel>
                <Select value={form.gender} onValueChange={(v) => setField("gender", v)}>
                  <SelectTrigger aria-invalid={!!err("gender")}>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="UNKNOWN">Prefer not to say</SelectItem>
                    <SelectItem value="MALE">Male</SelectItem>
                    <SelectItem value="FEMALE">Female</SelectItem>
                    <SelectItem value="OTHER">Other</SelectItem>
                  </SelectContent>
                </Select>
                {err("gender") && <FieldError>{err("gender")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("dateOfBirth")}>
                <FieldLabel htmlFor="be-dob">Date of Birth</FieldLabel>
                <Input
                  id="be-dob"
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => setField("dateOfBirth", e.target.value)}
                  aria-invalid={!!err("dateOfBirth")}
                />
                {err("dateOfBirth") && <FieldError>{err("dateOfBirth")}</FieldError>}
              </Field>
            </div>

            <Field data-invalid={!!err("email")}>
              <FieldLabel htmlFor="be-email">Email</FieldLabel>
              <Input
                id="be-email"
                type="text"
                inputMode="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="rahul@company.com"
                aria-invalid={!!err("email")}
              />
              {err("email") && <FieldError>{err("email")}</FieldError>}
            </Field>

            <div className="grid grid-cols-3 gap-2">
              <Field data-invalid={!!err("employeeCode")}>
                <FieldLabel htmlFor="be-empCode">Employee Code</FieldLabel>
                <Input
                  id="be-empCode"
                  value={form.employeeCode}
                  onChange={(e) => setField("employeeCode", e.target.value)}
                  placeholder="EMP001"
                  aria-invalid={!!err("employeeCode")}
                />
                {err("employeeCode") && <FieldError>{err("employeeCode")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("designation")}>
                <FieldLabel htmlFor="be-designation">Designation</FieldLabel>
                <Input
                  id="be-designation"
                  value={form.designation}
                  onChange={(e) => setField("designation", e.target.value)}
                  placeholder="Software Engineer"
                  aria-invalid={!!err("designation")}
                />
                {err("designation") && <FieldError>{err("designation")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("department")}>
                <FieldLabel htmlFor="be-department">Department</FieldLabel>
                <Input
                  id="be-department"
                  value={form.department}
                  onChange={(e) => setField("department", e.target.value)}
                  placeholder="Engineering"
                  aria-invalid={!!err("department")}
                />
                {err("department") && <FieldError>{err("department")}</FieldError>}
              </Field>
            </div>
          </FieldGroup>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <DialogFooter className="mt-4">
            <Button variant="outline" type="button" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Spinner data-icon="inline-start" />}
              {loading ? "Adding..." : "Add Employee"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
