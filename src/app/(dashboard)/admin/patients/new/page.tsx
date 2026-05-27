"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Users, UserPlus, Link2 } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PatientAvatar } from "@/components/patients/patient-avatar"
import { patientCreateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/patient"
import type { PhoneCheckResult, FamilyRole } from "@/lib/types/types"

const ROLES: { value: FamilyRole; label: string }[] = [
  { value: "HEAD", label: "Head" },
  { value: "SPOUSE", label: "Spouse" },
  { value: "CHILD", label: "Child" },
  { value: "PARENT", label: "Parent" },
  { value: "GUARDIAN", label: "Guardian" },
  { value: "OTHER", label: "Other" },
]

const EMPTY_FORM = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "UNKNOWN" as const,
}

type Step = "form" | "duplicate-phone"

export default function NewPatientPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [step, setStep] = useState<Step>("form")

  const [phoneCheck, setPhoneCheck] = useState<PhoneCheckResult | null>(null)
  const [checkingPhone, setCheckingPhone] = useState(false)

  const [familyAction, setFamilyAction] = useState<"join" | "skip">("join")
  const [familyRole, setFamilyRole] = useState<FamilyRole>("SPOUSE")
  const [addressChoice, setAddressChoice] = useState<"reuse" | "new" | "none">("none")
  const [reuseAddressFromId, setReuseAddressFromId] = useState<string | null>(null)

  const [addressForm, setAddressForm] = useState({
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    postalCode: "",
  })

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  function setAddressField(field: string, value: string) {
    setAddressForm((prev) => ({ ...prev, [field]: value }))
  }

  function reset() {
    setForm({ ...EMPTY_FORM })
    setError(null)
    setFieldErrors({})
    setStep("form")
    setPhoneCheck(null)
    setFamilyAction("join")
    setFamilyRole("SPOUSE")
    setAddressChoice("none")
    setReuseAddressFromId(null)
    setAddressForm({ addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "" })
  }

  async function handleStep1Submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const result = patientCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`/api/admin/patients/check-phone?phone=${encodeURIComponent(form.phone)}`)
      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to check phone number")
      }
      const data: PhoneCheckResult = await res.json()

      if (data.exists) {
        setPhoneCheck(data)
        const patientWithAddress = data.patients.find((c) => c.address !== null)
        if (patientWithAddress) {
          setAddressChoice("reuse")
          setReuseAddressFromId(patientWithAddress.id)
          setAddressForm({
            addressLine1: patientWithAddress.address?.addressLine1 ?? "",
            addressLine2: patientWithAddress.address?.addressLine2 ?? "",
            city: patientWithAddress.address?.city ?? "",
            state: patientWithAddress.address?.state ?? "",
            postalCode: patientWithAddress.address?.postalCode ?? "",
          })
        } else {
          setAddressChoice("new")
        }
        setStep("duplicate-phone")
      } else {
        await createPatient()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  async function handleStep2Submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    await createPatient()
  }

  async function createPatient() {
    setLoading(true)
    setError(null)
    try {
      const payload: Record<string, unknown> = {
        ...form,
        familyAction,
        familyRole: familyAction === "join" ? familyRole : undefined,
        addressChoice,
        reuseAddressFromId: addressChoice === "reuse" ? reuseAddressFromId : undefined,
        ...(addressChoice === "new" ? addressForm : {}),
      }

      const res = await fetch("/api/admin/patients/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to create patient")
      }

      const data = await res.json()
      toast.success("Patient created successfully")
      router.push(`/admin/patients/${data.patient.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const err = (name: string) => fieldErrors[name] ?? undefined

  if (step === "duplicate-phone" && phoneCheck) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft />
          </Button>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Duplicate Phone Detected</h1>
            <p className="text-sm text-muted-foreground">
              {phoneCheck.phone} is already registered with {phoneCheck.count} patient{phoneCheck.count !== 1 ? "s" : ""}.
            </p>
          </div>
        </div>

        <form onSubmit={handleStep2Submit} className="flex flex-col gap-6">
          <div className="rounded-lg border p-4">
            <div className="flex items-center gap-2 mb-3">
              <Users className="size-4 text-muted-foreground" />
              <span className="text-sm font-medium">Existing patient{phoneCheck.count !== 1 ? "s" : ""}</span>
            </div>
            <div className="flex flex-col gap-2">
              {phoneCheck.patients.map((c) => (
                <div key={c.id} className="flex items-center gap-3 rounded-md bg-muted/50 px-3 py-2">
                  <PatientAvatar firstName={c.firstName} middleName={c.middleName} lastName={c.lastName} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {c.firstName}{c.middleName ? ` ${c.middleName}` : ""} {c.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">{c.patientCode}{c.email ? ` · ${c.email}` : ""}</p>
                  </div>
                  <Badge variant={c.status === "ACTIVE" ? "default" : "secondary"}>{c.status}</Badge>
                </div>
              ))}
            </div>
            {phoneCheck.hasFamily && phoneCheck.familyDisplayName && (
              <div className="mt-2 flex items-center gap-2">
                <Link2 className="size-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  Already in family: <strong>{phoneCheck.familyDisplayName}</strong>
                </span>
              </div>
            )}
          </div>

          <FieldSet>
            <FieldLegend variant="label">How would you like to add this patient?</FieldLegend>
            <RadioGroup
              value={familyAction}
              onValueChange={(v) => setFamilyAction(v as "join" | "skip")}
            >
              <Field orientation="horizontal">
                <RadioGroupItem value="join" />
                <FieldContent>
                  <FieldTitle>
                    <UserPlus className="size-3.5" />
                    Join as family member
                  </FieldTitle>
                  <FieldDescription>
                    Link this patient to the existing patient&apos;s family with a role.
                  </FieldDescription>
                </FieldContent>
              </Field>
              <Field orientation="horizontal">
                <RadioGroupItem value="skip" />
                <FieldContent>
                  <FieldTitle>Create separately</FieldTitle>
                  <FieldDescription>
                    Create this patient without linking to the family.
                  </FieldDescription>
                </FieldContent>
              </Field>
            </RadioGroup>
          </FieldSet>

          {familyAction === "join" && (
            <div className="flex flex-col gap-4 rounded-lg border p-4">
              <Field>
                <FieldLabel htmlFor="familyRole">Family role</FieldLabel>
                <Select value={familyRole} onValueChange={(v) => setFamilyRole(v as FamilyRole)}>
                  <SelectTrigger id="familyRole">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((r) => (
                      <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <FieldSet>
                <FieldLegend variant="label">Address</FieldLegend>
                <RadioGroup
                  value={addressChoice}
                  onValueChange={(v) => {
                    setAddressChoice(v as "reuse" | "new" | "none")
                    if (v === "reuse") {
                      const target = phoneCheck.patients.find((c) => c.id === reuseAddressFromId) ??
                        phoneCheck.patients.find((c) => c.address !== null)
                      if (target?.address) {
                        setReuseAddressFromId(target.id)
                        setAddressForm({
                          addressLine1: target.address.addressLine1 ?? "",
                          addressLine2: target.address.addressLine2 ?? "",
                          city: target.address.city ?? "",
                          state: target.address.state ?? "",
                          postalCode: target.address.postalCode ?? "",
                        })
                      }
                    } else if (v === "new") {
                      setAddressForm({ addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "" })
                    }
                  }}
                >
                  {phoneCheck.patients.some((c) => c.address !== null) && (
                    <Field orientation="horizontal">
                      <RadioGroupItem value="reuse" />
                      <FieldContent>
                        <FieldTitle>Use same address</FieldTitle>
                        <FieldDescription>
                          Copy address from {phoneCheck.patients.find((c) => c.address !== null)?.firstName ?? "existing patient"} {phoneCheck.patients.find((c) => c.address !== null)?.lastName ?? ""}
                        </FieldDescription>
                      </FieldContent>
                    </Field>
                  )}
                  <Field orientation="horizontal">
                    <RadioGroupItem value="new" />
                    <FieldContent>
                      <FieldTitle>Enter different address</FieldTitle>
                      <FieldDescription>
                        Provide a new address for this patient.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                  <Field orientation="horizontal">
                    <RadioGroupItem value="none" />
                    <FieldContent>
                      <FieldTitle>No address for now</FieldTitle>
                      <FieldDescription>
                        Skip address — you can add it later.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                </RadioGroup>
              </FieldSet>

              {addressChoice === "reuse" && (
                <div className="rounded-md bg-muted/50 px-3 py-2">
                  <p className="text-sm font-medium">Reusing address</p>
                  <p className="text-xs text-muted-foreground">
                    {addressForm.addressLine1}{addressForm.addressLine2 ? `, ${addressForm.addressLine2}` : ""}
                    {addressForm.city ? ` — ${addressForm.city}` : ""}
                    {addressForm.state ? `, ${addressForm.state}` : ""}
                    {addressForm.postalCode ? ` ${addressForm.postalCode}` : ""}
                  </p>
                </div>
              )}

              {addressChoice === "new" && (
                <FieldGroup>
                  <Field data-invalid={!!err("addressLine1")}>
                    <FieldLabel htmlFor="uAddr1">Address line 1</FieldLabel>
                    <Input id="uAddr1" value={addressForm.addressLine1} onChange={(e) => setAddressField("addressLine1", e.target.value)} placeholder="Street address" />
                  </Field>
                  <Field data-invalid={!!err("addressLine2")}>
                    <FieldLabel htmlFor="uAddr2">Address line 2</FieldLabel>
                    <Input id="uAddr2" value={addressForm.addressLine2} onChange={(e) => setAddressField("addressLine2", e.target.value)} placeholder="Apartment, suite, etc." />
                  </Field>
                  <div className="grid grid-cols-3 gap-2">
                    <Field data-invalid={!!err("city")}>
                      <FieldLabel htmlFor="uCity">City</FieldLabel>
                      <Input id="uCity" value={addressForm.city} onChange={(e) => setAddressField("city", e.target.value)} placeholder="City" />
                    </Field>
                    <Field data-invalid={!!err("state")}>
                      <FieldLabel htmlFor="uState">State</FieldLabel>
                      <Input id="uState" value={addressForm.state} onChange={(e) => setAddressField("state", e.target.value)} placeholder="State" />
                    </Field>
                    <Field data-invalid={!!err("postalCode")}>
                      <FieldLabel htmlFor="uPostal">Postal code</FieldLabel>
                      <Input id="uPostal" value={addressForm.postalCode} onChange={(e) => setAddressField("postalCode", e.target.value)} placeholder="400001" />
                    </Field>
                  </div>
                </FieldGroup>
              )}
            </div>
          )}

          {error && <FieldError>{error}</FieldError>}

          <div className="flex items-center gap-2">
            <Button variant="outline" type="button" onClick={() => { setStep("form"); setPhoneCheck(null); setError(null); }}>
              Back
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? <Spinner data-icon="inline-start" /> : <Save data-icon="inline-start" />}
              {loading ? "Creating..." : familyAction === "join" ? "Create & Join Family" : "Create Patient"}
            </Button>
          </div>
        </form>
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
          <h1 className="text-xl font-bold tracking-tight">Add Patient</h1>
          <p className="text-sm text-muted-foreground">
            Enter basic details. If the phone number already exists, you&apos;ll get options to link as family.
          </p>
        </div>
      </div>

      <form onSubmit={handleStep1Submit} noValidate>
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!err("firstName")}>
              <FieldLabel htmlFor="ufirstName">First name</FieldLabel>
              <Input
                id="ufirstName"
                value={form.firstName}
                onChange={(e) => setField("firstName", e.target.value)}
                placeholder="John"
                aria-invalid={!!err("firstName")}
              />
              {err("firstName") && <FieldError>{err("firstName")}</FieldError>}
            </Field>
            <Field data-invalid={!!err("middleName")}>
              <FieldLabel htmlFor="umiddleName">Middle</FieldLabel>
              <Input
                id="umiddleName"
                value={form.middleName}
                onChange={(e) => setField("middleName", e.target.value)}
                placeholder="(optional)"
                aria-invalid={!!err("middleName")}
              />
              {err("middleName") && <FieldError>{err("middleName")}</FieldError>}
            </Field>
            <Field data-invalid={!!err("lastName")}>
              <FieldLabel htmlFor="ulastName">Last name</FieldLabel>
              <Input
                id="ulastName"
                value={form.lastName}
                onChange={(e) => setField("lastName", e.target.value)}
                placeholder="Doe"
                aria-invalid={!!err("lastName")}
              />
              {err("lastName") && <FieldError>{err("lastName")}</FieldError>}
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!err("email")}>
              <FieldLabel htmlFor="uemail">Email</FieldLabel>
              <Input
                id="uemail"
                type="text"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="patient@evergreen.com"
                aria-invalid={!!err("email")}
              />
              {err("email") && <FieldError>{err("email")}</FieldError>}
            </Field>
            <Field data-invalid={!!err("phone")}>
              <FieldLabel htmlFor="uphone">Phone</FieldLabel>
              <Input
                id="uphone"
                type="text"
                inputMode="tel"
                autoComplete="tel"
                value={form.phone}
                onChange={(e) => setField("phone", e.target.value)}
                placeholder="9876543210"
                aria-invalid={!!err("phone")}
              />
              {err("phone") && <FieldError>{err("phone")}</FieldError>}
            </Field>
          </div>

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

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex items-center gap-2">
            <Button type="submit" disabled={loading || checkingPhone}>
              {(loading || checkingPhone) ? <Spinner data-icon="inline-start" /> : <Save data-icon="inline-start" />}
              {checkingPhone ? "Checking..." : loading ? "Creating..." : "Continue"}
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
