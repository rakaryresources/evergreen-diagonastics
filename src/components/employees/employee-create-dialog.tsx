"use client"

import { useState } from "react"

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
import { employeeCreateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/employee"
import type { Credentials } from "../../lib/types/types"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreated: () => void
}

const EMPTY_FORM = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "UNKNOWN" as const,
}

export function EmployeeCreateDialog({ open, onOpenChange, onCreated }: Props) {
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

  function reset() {
    setForm({ ...EMPTY_FORM })
    setError(null)
    setCredentials(null)
    setFieldErrors({})
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) reset()
  }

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
      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  const err = (name: string) => fieldErrors[name] ?? undefined

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        {credentials ? (
          <div className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>Employee Created</DialogTitle>
              <DialogDescription>
                Share these credentials with the employee. You can now fill in their full profile.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-3">
              <Alert>
                <AlertDescription>
                  <strong>Email:</strong> {credentials.email}
                </AlertDescription>
              </Alert>
              <Alert>
                <AlertDescription>
                  <strong>Password:</strong> {credentials.password}
                </AlertDescription>
              </Alert>
              <p className="text-sm text-muted-foreground">
                Copy these credentials now — the password won&apos;t be shown again.
              </p>
            </div>
            <DialogFooter>
              <Button onClick={() => handleOpenChange(false)}>Done</Button>
            </DialogFooter>
          </div>
        ) : (
          <form onSubmit={handleCreate} noValidate>
            <DialogHeader>
              <DialogTitle>Add Employee</DialogTitle>
              <DialogDescription>
                Enter basic details. A password will be auto-generated. You can add more details later.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup className="mt-4">
              <div className="grid grid-cols-3 gap-2">
                <Field data-invalid={!!err("firstName")}>
                  <FieldLabel htmlFor="efirstName">First name</FieldLabel>
                  <Input
                    id="efirstName"
                    value={form.firstName}
                    onChange={(e) => setField("firstName", e.target.value)}
                    placeholder="John"
                    aria-invalid={!!err("firstName")}
                  />
                  {err("firstName") && <FieldError>{err("firstName")}</FieldError>}
                </Field>
                <Field data-invalid={!!err("middleName")}>
                  <FieldLabel htmlFor="emiddleName">Middle</FieldLabel>
                  <Input
                    id="emiddleName"
                    value={form.middleName}
                    onChange={(e) => setField("middleName", e.target.value)}
                    placeholder="(optional)"
                    aria-invalid={!!err("middleName")}
                  />
                  {err("middleName") && <FieldError>{err("middleName")}</FieldError>}
                </Field>
                <Field data-invalid={!!err("lastName")}>
                  <FieldLabel htmlFor="elastName">Last name</FieldLabel>
                  <Input
                    id="elastName"
                    value={form.lastName}
                    onChange={(e) => setField("lastName", e.target.value)}
                    placeholder="Doe"
                    aria-invalid={!!err("lastName")}
                  />
                  {err("lastName") && <FieldError>{err("lastName")}</FieldError>}
                </Field>
              </div>
              <Field data-invalid={!!err("email")}>
                <FieldLabel htmlFor="eemail">Email</FieldLabel>
                <Input
                  id="eemail"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder="employee@evergreen.com"
                  aria-invalid={!!err("email")}
                />
                {err("email") && <FieldError>{err("email")}</FieldError>}
              </Field>
              <Field data-invalid={!!err("phone")}>
                <FieldLabel htmlFor="ephone">Phone</FieldLabel>
                <Input
                  id="ephone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  placeholder="9876543210"
                  aria-invalid={!!err("phone")}
                />
                {err("phone") && <FieldError>{err("phone")}</FieldError>}
              </Field>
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
              {error && <FieldError>{error}</FieldError>}
            </FieldGroup>
            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => handleOpenChange(false)}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Employee"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
