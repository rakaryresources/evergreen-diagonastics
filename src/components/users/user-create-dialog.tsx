"use client"

import { useCallback, useState } from "react"
import { Link2, Users, UserPlus } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet, FieldTitle } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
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
import { UserAvatar } from "./user-avatar"
import { userCreateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/user"
import type { Credentials, PhoneCheckResult, FamilyRole } from "../../lib/types/types"

const ROLES: { value: FamilyRole; label: string }[] = [
  { value: "HEAD", label: "Head" },
  { value: "SPOUSE", label: "Spouse" },
  { value: "CHILD", label: "Child" },
  { value: "PARENT", label: "Parent" },
  { value: "GUARDIAN", label: "Guardian" },
  { value: "OTHER", label: "Other" },
]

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

type Step = "form" | "duplicate-phone" | "success"

export function UserCreateDialog({ open, onOpenChange, onCreated }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [credentials, setCredentials] = useState<Credentials | null>(null)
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
    setCredentials(null)
    setFieldErrors({})
    setStep("form")
    setPhoneCheck(null)
    setFamilyAction("join")
    setFamilyRole("SPOUSE")
    setAddressChoice("none")
    setReuseAddressFromId(null)
    setAddressForm({ addressLine1: "", addressLine2: "", city: "", state: "", postalCode: "" })
  }

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) reset()
  }

  const checkPhone = useCallback(async (phone: string) => {
    if (!phone || !/^[6-9]\d{9}$/.test(phone)) return

    setCheckingPhone(true)
    try {
      const res = await fetch(`/api/admin/users/check-phone?phone=${encodeURIComponent(phone)}`)
      if (!res.ok) return
      const data: PhoneCheckResult = await res.json()

      if (data.exists) {
        setPhoneCheck(data)
        setStep("duplicate-phone")
        const customerWithAddress = data.customers.find((c) => c.address !== null)
        if (customerWithAddress) {
          setAddressChoice("reuse")
          setReuseAddressFromId(customerWithAddress.id)
          setAddressForm({
            addressLine1: customerWithAddress.address?.addressLine1 ?? "",
            addressLine2: customerWithAddress.address?.addressLine2 ?? "",
            city: customerWithAddress.address?.city ?? "",
            state: customerWithAddress.address?.state ?? "",
            postalCode: customerWithAddress.address?.postalCode ?? "",
          })
        } else {
          setAddressChoice("new")
        }
      }
    } catch {
    } finally {
      setCheckingPhone(false)
    }
  }, [])

  async function handleStep1Submit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const result = userCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      return
    }

    setLoading(true)
    try {
      const res = await fetch(`/api/admin/users/check-phone?phone=${encodeURIComponent(form.phone)}`)
      if (!res.ok) {
        const errData = await res.json().catch(() => null)
        throw new Error(errData?.error ?? "Failed to check phone number")
      }
      const data: PhoneCheckResult = await res.json()

      if (data.exists) {
        setPhoneCheck(data)
        const customerWithAddress = data.customers.find((c) => c.address !== null)
        if (customerWithAddress) {
          setAddressChoice("reuse")
          setReuseAddressFromId(customerWithAddress.id)
          setAddressForm({
            addressLine1: customerWithAddress.address?.addressLine1 ?? "",
            addressLine2: customerWithAddress.address?.addressLine2 ?? "",
            city: customerWithAddress.address?.city ?? "",
            state: customerWithAddress.address?.state ?? "",
            postalCode: customerWithAddress.address?.postalCode ?? "",
          })
        } else {
          setAddressChoice("new")
        }
        setStep("duplicate-phone")
      } else {
        await createUser()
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
    await createUser()
  }

  async function createUser() {
    setLoading(true)
    setError(null)

    const result = userCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      setLoading(false)
      return
    }

    const payload: Record<string, unknown> = {
      ...result.data,
      familyAction: phoneCheck ? familyAction : "skip",
      familyRole: phoneCheck ? familyRole : undefined,
    }

    if (phoneCheck && familyAction === "join" && addressChoice === "reuse" && reuseAddressFromId) {
      payload.useExistingAddressFrom = reuseAddressFromId
    } else if (addressChoice === "new" || (addressChoice === "none" && !phoneCheck)) {
      payload.addressLine1 = addressForm.addressLine1 || undefined
      payload.addressLine2 = addressForm.addressLine2 || undefined
      payload.city = addressForm.city || undefined
      payload.state = addressForm.state || undefined
      payload.postalCode = addressForm.postalCode || undefined
    }

    try {
      const res = await fetch("/api/admin/users/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await res.json().catch(() => null)

      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to create user")
      }

      setCredentials(data.credentials)
      setStep("success")
      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  const err = (name: string) => fieldErrors[name] ?? undefined

  if (step === "success" && credentials) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>User Created</DialogTitle>
            <DialogDescription>
              Share these credentials with the user. You can now fill in their full profile.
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
        </DialogContent>
      </Dialog>
    )
  }

  if (step === "duplicate-phone" && phoneCheck) {
    return (
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Duplicate Phone Detected</DialogTitle>
            <DialogDescription>
              {phoneCheck.phone} is already registered with {phoneCheck.count} customer{phoneCheck.count !== 1 ? "s" : ""}.
              Choose how to proceed.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4">
            <div className="rounded-lg border p-3">
              <div className="flex items-center gap-2 mb-2">
                <Users className="size-4 text-muted-foreground" />
                <span className="text-sm font-medium">Existing customer{phoneCheck.count !== 1 ? "s" : ""}</span>
              </div>
              <div className="flex flex-col gap-2">
                {phoneCheck.customers.map((c) => (
                  <div key={c.id} className="flex items-center gap-3 rounded-md bg-muted/50 px-3 py-2">
                    <UserAvatar firstName={c.firstName} middleName={c.middleName} lastName={c.lastName} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {c.firstName}{c.middleName ? ` ${c.middleName}` : ""} {c.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">{c.customerCode}{c.email ? ` · ${c.email}` : ""}</p>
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

            <form onSubmit={handleStep2Submit} className="flex flex-col gap-4">
              <FieldSet>
                <FieldLegend variant="label">How would you like to add this user?</FieldLegend>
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
                        Link this user to the existing customer&apos;s family with a role.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                  <Field orientation="horizontal">
                    <RadioGroupItem value="skip" />
                    <FieldContent>
                      <FieldTitle>Create separately</FieldTitle>
                      <FieldDescription>
                        Create this user without linking to the family.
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
                          const target = phoneCheck.customers.find((c) => c.id === reuseAddressFromId) ??
                            phoneCheck.customers.find((c) => c.address !== null)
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
                      {phoneCheck.customers.some((c) => c.address !== null) && (
                        <Field orientation="horizontal">
                          <RadioGroupItem value="reuse" />
                          <FieldContent>
                            <FieldTitle>Use same address</FieldTitle>
                            <FieldDescription>
                              Copy address from {phoneCheck.customers.find((c) => c.address !== null)?.firstName ?? "existing user"} {phoneCheck.customers.find((c) => c.address !== null)?.lastName ?? ""}
                            </FieldDescription>
                          </FieldContent>
                        </Field>
                      )}
                      <Field orientation="horizontal">
                        <RadioGroupItem value="new" />
                        <FieldContent>
                          <FieldTitle>Enter different address</FieldTitle>
                          <FieldDescription>
                            Provide a new address for this user.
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

              <DialogFooter>
                <Button variant="outline" type="button" onClick={() => { setStep("form"); setPhoneCheck(null); setError(null); }}>
                  Back
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Creating..." : familyAction === "join" ? "Create & Join Family" : "Create User"}
                </Button>
              </DialogFooter>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleStep1Submit} noValidate>
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
            <DialogDescription>
              Enter basic details. If the phone number already exists, you&apos;ll get options to link as family.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup className="mt-4">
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
            <Field data-invalid={!!err("email")}>
              <FieldLabel htmlFor="uemail">Email</FieldLabel>
              <Input
                id="uemail"
                type="text"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setField("email", e.target.value)}
                placeholder="user@evergreen.com"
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
            <Button type="submit" disabled={loading || checkingPhone}>
              {checkingPhone ? "Checking..." : loading ? "Creating..." : "Continue"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}