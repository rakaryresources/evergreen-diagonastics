"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, ChevronRight, ChevronLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

type Gender = "MALE" | "FEMALE" | "OTHER" | "UNKNOWN"

type FormData = {
  firstName: string
  middleName: string
  lastName: string
  dateOfBirth: string
  gender: Gender
  email: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  postalCode: string
}

const initialFormData: FormData = {
  firstName: "",
  middleName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "UNKNOWN",
  email: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  postalCode: "",
}

export function UserOnboardingForm({
  onboardingToken,
  phone,
}: {
  onboardingToken: string
  phone: string
}) {
  const router = useRouter()
  const [step, setStep] = useState<"personal" | "address">("personal")
  const [form, setForm] = useState<FormData>(initialFormData)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError("First name and last name are required")
      return
    }

    setLoading(true)

    const res = await fetch("/api/customer/onboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        onboardingToken,
        ...form,
      }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Failed to create profile")
      return
    }

    const data = await res.json()
  if (data.accessToken && data.refreshToken) {
    const supabase = createClient()
    await supabase.auth.setSession({
      access_token: data.accessToken,
      refresh_token: data.refreshToken,
    })
  }

  router.push(data.redirectTo ?? "/user")
}

  return (
    <Card>
      <CardHeader>
        <CardTitle>Complete your profile</CardTitle>
        <CardDescription>
          Welcome! Set up your patient profile for {phone}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={step === "personal" ? (e) => { e.preventDefault(); setStep("address") } : handleSubmit}>
          <FieldGroup>
            {step === "personal" && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <Field>
                    <FieldLabel htmlFor="firstName">First name</FieldLabel>
                    <Input
                      id="firstName"
                      value={form.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      placeholder="John"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                    <Input
                      id="lastName"
                      value={form.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      placeholder="Doe"
                      required
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="middleName">Middle name (optional)</FieldLabel>
                  <Input
                    id="middleName"
                    value={form.middleName}
                    onChange={(e) => updateField("middleName", e.target.value)}
                    placeholder="Middle name"
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field>
                    <FieldLabel htmlFor="dateOfBirth">Date of birth</FieldLabel>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={form.dateOfBirth}
                      onChange={(e) => updateField("dateOfBirth", e.target.value)}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="gender">Gender</FieldLabel>
                    <select
                      id="gender"
                      value={form.gender}
                      onChange={(e) => updateField("gender", e.target.value)}
                      className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm transition-colors outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
                    >
                      <option value="UNKNOWN">Prefer not to say</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="email">Email (optional)</FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="john@example.com"
                  />
                  <FieldDescription>
                    We&apos;ll send reports and updates to this email.
                  </FieldDescription>
                </Field>
              </>
            )}

            {step === "address" && (
              <>
                <Field>
                  <FieldLabel htmlFor="addressLine1">Address line 1</FieldLabel>
                  <Input
                    id="addressLine1"
                    value={form.addressLine1}
                    onChange={(e) => updateField("addressLine1", e.target.value)}
                    placeholder="123 Main Street"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="addressLine2">Address line 2 (optional)</FieldLabel>
                  <Input
                    id="addressLine2"
                    value={form.addressLine2}
                    onChange={(e) => updateField("addressLine2", e.target.value)}
                    placeholder="Apartment, suite, etc."
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field>
                    <FieldLabel htmlFor="city">City</FieldLabel>
                    <Input
                      id="city"
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      placeholder="Mumbai"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="state">State</FieldLabel>
                    <Input
                      id="state"
                      value={form.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      placeholder="Maharashtra"
                    />
                  </Field>
                </div>
                <Field>
                  <FieldLabel htmlFor="postalCode">Postal code</FieldLabel>
                  <Input
                    id="postalCode"
                    value={form.postalCode}
                    onChange={(e) => updateField("postalCode", e.target.value)}
                    placeholder="400001"
                  />
                </Field>
              </>
            )}

            {error && <FieldError>{error}</FieldError>}

            <div className="flex gap-2">
              {step === "address" && (
                <Button type="button" variant="outline" onClick={() => setStep("personal")}>
                  <ChevronLeft />
                  Back
                </Button>
              )}
              <Button type="submit" disabled={loading} className="flex-1">
                {step === "personal" ? (
                  <>
                    Next
                    <ChevronRight />
                  </>
                ) : loading ? (
                  "Creating profile..."
                ) : (
                  <>
                    <User />
                    Create profile
                  </>
                )}
              </Button>
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
