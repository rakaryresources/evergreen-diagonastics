"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Pencil, UserCheck } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  businessEmployeeUpdateSchema,
  businessEmployeeDeactivateSchema,
  formatZodErrors,
} from "@/lib/validations/business-employee"
import { formatDate } from "@/lib/utils/date"
import type { BusinessEmployeeFull, BusinessEmployeeStatus } from "@/lib/types/types"

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ACTIVE: "default",
  INACTIVE: "destructive",
  ON_LEAVE: "secondary",
  TERMINATED: "destructive",
}

type Props = {
  employeeId: string
}

export function BusinessEmployeeDetailView({ employeeId }: Props) {
  const router = useRouter()
  const [employee, setEmployee] = useState<BusinessEmployeeFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editMode, setEditMode] = useState(false)
  const [editLoading, setEditLoading] = useState(false)
  const [editError, setEditError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [deactivateOpen, setDeactivateOpen] = useState(false)
  const [deactivateLoading, setDeactivateLoading] = useState(false)
  const [deactivateStatus, setDeactivateStatus] = useState<BusinessEmployeeStatus>("INACTIVE")

  const [form, setForm] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    gender: "UNKNOWN" as string,
    dateOfBirth: "",
    email: "",
    employeeCode: "",
    designation: "",
    department: "",
    status: "ACTIVE" as string,
  })

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  async function fetchEmployee() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`/api/business/employees/${employeeId}`)
      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to fetch employee")
      }
      const data = await res.json()
      const emp = data.employee as BusinessEmployeeFull
      setEmployee(emp)
      setForm({
        firstName: emp.firstName,
        middleName: emp.middleName ?? "",
        lastName: emp.lastName,
        gender: emp.gender,
        dateOfBirth: emp.dateOfBirth ? emp.dateOfBirth.split("T")[0] : "",
        email: emp.email ?? "",
        employeeCode: emp.employeeCode ?? "",
        designation: emp.designation ?? "",
        department: emp.department ?? "",
        status: emp.status,
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEmployee()
  }, [employeeId])

  async function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault()
    setEditError(null)
    setFieldErrors({})

    const payload = {
      firstName: form.firstName || undefined,
      middleName: form.middleName || undefined,
      lastName: form.lastName || undefined,
      gender: form.gender as "MALE" | "FEMALE" | "OTHER" | "UNKNOWN",
      dateOfBirth: form.dateOfBirth || undefined,
      email: form.email || undefined,
      employeeCode: form.employeeCode || undefined,
      designation: form.designation || undefined,
      department: form.department || undefined,
      status: form.status as BusinessEmployeeStatus,
    }

    const result = businessEmployeeUpdateSchema.safeParse(payload)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      return
    }

    setEditLoading(true)
    try {
      const res = await fetch(`/api/business/employees/${employeeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })
      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to update employee")
      }
      setEditMode(false)
      fetchEmployee()
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setEditLoading(false)
    }
  }

  async function handleDeactivate() {
    setDeactivateLoading(true)
    try {
      const res = await fetch(`/api/business/employees/${employeeId}/deactivate`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: deactivateStatus }),
      })
      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to deactivate employee")
      }
      setDeactivateOpen(false)
      fetchEmployee()
    } catch (err) {
      setEditError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setDeactivateLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner className="size-6" />
      </div>
    )
  }

  if (error || !employee) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="ghost" onClick={() => router.push("/business/employees")}>
          <ArrowLeft className="size-4 mr-1" /> Back to Employees
        </Button>
        <Alert variant="destructive">
          <AlertDescription>{error ?? "Employee not found"}</AlertDescription>
        </Alert>
      </div>
    )
  }

  const err = (name: string) => fieldErrors[name] ?? undefined

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.push("/business/employees")}>
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {employee.firstName} {employee.middleName ? `${employee.middleName} ` : ""}{employee.lastName}
            </h1>
            {employee.employeeCode && (
              <p className="text-sm text-muted-foreground">{employee.employeeCode}</p>
            )}
          </div>
          <Badge variant={statusVariant[employee.status] ?? "outline"}>
            {employee.status.replace("_", " ")}
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          {employee.status === "ACTIVE" && (
            <Button variant="outline" size="sm" onClick={() => { setDeactivateStatus("INACTIVE"); setDeactivateOpen(true); }}>
              Deactivate
            </Button>
          )}
          <Button
            size="sm"
            onClick={() => setEditMode(!editMode)}
          >
            <Pencil className="size-4 mr-1" />
            {editMode ? "Cancel" : "Edit"}
          </Button>
        </div>
      </div>

      {editMode ? (
        <form onSubmit={handleEditSubmit}>
          <Card>
            <CardHeader>
              <CardTitle>Edit Employee</CardTitle>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <div className="grid grid-cols-3 gap-2">
                  <Field data-invalid={!!err("firstName")}>
                    <FieldLabel>First name *</FieldLabel>
                    <Input value={form.firstName} onChange={(e) => setField("firstName", e.target.value)} />
                    {err("firstName") && <FieldError>{err("firstName")}</FieldError>}
                  </Field>
                  <Field>
                    <FieldLabel>Middle</FieldLabel>
                    <Input value={form.middleName} onChange={(e) => setField("middleName", e.target.value)} />
                  </Field>
                  <Field data-invalid={!!err("lastName")}>
                    <FieldLabel>Last name *</FieldLabel>
                    <Input value={form.lastName} onChange={(e) => setField("lastName", e.target.value)} />
                    {err("lastName") && <FieldError>{err("lastName")}</FieldError>}
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Field data-invalid={!!err("gender")}>
                    <FieldLabel>Gender</FieldLabel>
                    <Select value={form.gender} onValueChange={(v) => setField("gender", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="UNKNOWN">Prefer not to say</SelectItem>
                        <SelectItem value="MALE">Male</SelectItem>
                        <SelectItem value="FEMALE">Female</SelectItem>
                        <SelectItem value="OTHER">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field data-invalid={!!err("dateOfBirth")}>
                    <FieldLabel>Date of Birth</FieldLabel>
                    <Input type="date" value={form.dateOfBirth} onChange={(e) => setField("dateOfBirth", e.target.value)} />
                    {err("dateOfBirth") && <FieldError>{err("dateOfBirth")}</FieldError>}
                  </Field>
                </div>
                <Field data-invalid={!!err("email")}>
                  <FieldLabel>Email</FieldLabel>
                  <Input type="text" inputMode="email" value={form.email} onChange={(e) => setField("email", e.target.value)} />
                  {err("email") && <FieldError>{err("email")}</FieldError>}
                </Field>
                <div className="grid grid-cols-3 gap-2">
                  <Field data-invalid={!!err("employeeCode")}>
                    <FieldLabel>Employee Code</FieldLabel>
                    <Input value={form.employeeCode} onChange={(e) => setField("employeeCode", e.target.value)} />
                    {err("employeeCode") && <FieldError>{err("employeeCode")}</FieldError>}
                  </Field>
                  <Field data-invalid={!!err("designation")}>
                    <FieldLabel>Designation</FieldLabel>
                    <Input value={form.designation} onChange={(e) => setField("designation", e.target.value)} />
                    {err("designation") && <FieldError>{err("designation")}</FieldError>}
                  </Field>
                  <Field data-invalid={!!err("department")}>
                    <FieldLabel>Department</FieldLabel>
                    <Input value={form.department} onChange={(e) => setField("department", e.target.value)} />
                    {err("department") && <FieldError>{err("department")}</FieldError>}
                  </Field>
                </div>
                <Field data-invalid={!!err("status")}>
                  <FieldLabel>Status</FieldLabel>
                  <Select value={form.status} onValueChange={(v) => setField("status", v)}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACTIVE">Active</SelectItem>
                      <SelectItem value="INACTIVE">Inactive</SelectItem>
                      <SelectItem value="ON_LEAVE">On Leave</SelectItem>
                      <SelectItem value="TERMINATED">Terminated</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>

              {editError && (
                <Alert variant="destructive" className="mt-4">
                  <AlertDescription>{editError}</AlertDescription>
                </Alert>
              )}

              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" type="button" onClick={() => setEditMode(false)}>Cancel</Button>
                <Button type="submit" disabled={editLoading}>
                  {editLoading && <Spinner data-icon="inline-start" />}
                  {editLoading ? "Saving..." : "Save Changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Personal Details</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-muted-foreground">First Name</dt>
                  <dd className="font-medium">{employee.firstName}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Middle Name</dt>
                  <dd className="font-medium">{employee.middleName ?? "—"}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Last Name</dt>
                  <dd className="font-medium">{employee.lastName}</dd>
                </div>
<div>
                  <dt className="text-muted-foreground">Status</dt>
                  <dd>
                    <Badge variant={statusVariant[employee.status] ?? "outline"}>
                      {employee.status.replace("_", " ")}
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Business</dt>
                  <dd className="font-medium">{employee.business.name}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        </div>
      )}

      <Dialog open={deactivateOpen} onOpenChange={setDeactivateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Deactivate Employee</DialogTitle>
            <DialogDescription>
              Set the status for {employee.firstName} {employee.lastName}.
            </DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel>New Status</FieldLabel>
            <Select value={deactivateStatus} onValueChange={(v) => setDeactivateStatus(v as BusinessEmployeeStatus)}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="INACTIVE">Inactive</SelectItem>
                <SelectItem value="TERMINATED">Terminated</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeactivateOpen(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeactivate} disabled={deactivateLoading}>
              {deactivateLoading && <Spinner data-icon="inline-start" />}
              {deactivateLoading ? "Updating..." : "Confirm"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
