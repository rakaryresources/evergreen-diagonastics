"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { User, Check, ChevronRight, ChevronLeft } from "@/components/ui/icons"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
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

const genderOptions: { value: Gender; label: string }[] = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
  { value: "UNKNOWN", label: "Prefer not to say" },
]

type StepConfig = {
  id: number
  title: string
  subtitle: string
}

const steps: StepConfig[] = [
  {
    id: 1,
    title: "What's your name?",
    subtitle: "Let's start with the basics so we can identify you correctly.",
  },
  {
    id: 2,
    title: "A few personal details",
    subtitle: "This helps us personalize your care and communications.",
  },
  {
    id: 3,
    title: "Where do you live?",
    subtitle: "We need your address for records and any physical correspondence.",
  },
]

export function PatientOnboardingForm({
  onboardingToken,
  phone,
}: {
  onboardingToken: string
  phone: string
}) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [form, setForm] = useState<FormData>(initialFormData)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (error) setError(null)
  }

  function validateStep(step: number): string | null {
    switch (step) {
      case 0:
        if (!form.firstName.trim()) return "First name is required"
        if (!form.lastName.trim()) return "Last name is required"
        return null
      case 1:
        if (!form.dateOfBirth) return "Date of birth is required"
        return null
      case 2:
        return null
      default:
        return null
    }
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const validationError = validateStep(currentStep)
    if (validationError) {
      setError(validationError)
      return
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  function handleBack() {
    setError(null)
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const validationError = validateStep(currentStep)
    if (validationError) {
      setError(validationError)
      return
    }

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError("First name and last name are required")
      return
    }

    setLoading(true)

    const res = await fetch("/api/patient/onboard", {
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

    router.push(data.redirectTo ?? "/patient")
  }

  const progressPercent = ((currentStep + 1) / steps.length) * 100
  const stepConfig = steps[currentStep]

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Step indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-muted-foreground">
            Step {currentStep + 1}/{steps.length}
          </span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          {stepConfig.title}
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {stepConfig.subtitle}
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={
          currentStep === steps.length - 1 ? handleSubmit : handleNext
        }
      >
        <FieldGroup>
          {currentStep === 0 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="firstName">First name</FieldLabel>
                  <Input
                    id="firstName"
                    value={form.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    placeholder="e.g. Rahul"
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="lastName">Last name</FieldLabel>
                  <Input
                    id="lastName"
                    value={form.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    placeholder="e.g. Sharma"
                    required
                  />
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="middleName">
                  Middle name{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </FieldLabel>
                <Input
                  id="middleName"
                  value={form.middleName}
                  onChange={(e) => updateField("middleName", e.target.value)}
                  placeholder="e.g. Kumar"
                />
              </Field>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-5">
              <Field>
                <FieldLabel htmlFor="dateOfBirth">Date of birth</FieldLabel>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => updateField("dateOfBirth", e.target.value)}
                  required
                />
              </Field>

              <div>
                <label className="flex items-center gap-2 text-sm leading-none font-medium mb-3">
                  Gender
                </label>
                <div className="flex flex-wrap gap-3">
                  {genderOptions.map((option) => {
                    const isSelected = form.gender === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => updateField("gender", option.value)}
                        className={`
                          inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-all
                          ${
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground shadow-sm"
                              : "border-input bg-background text-foreground hover:bg-muted hover:border-muted-foreground/25"
                          }
                        `}
                      >
                        {isSelected && (
                          <Check className="size-3.5" />
                        )}
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <Field>
                <FieldLabel htmlFor="email">
                  Email{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="rahul@example.com"
                />
                <FieldDescription>
                  We&apos;ll send reports and updates to this email.
                </FieldDescription>
              </Field>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-5">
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
                <FieldLabel htmlFor="addressLine2">
                  Address line 2{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </FieldLabel>
                <Input
                  id="addressLine2"
                  value={form.addressLine2}
                  onChange={(e) => updateField("addressLine2", e.target.value)}
                  placeholder="Apartment, suite, etc."
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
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
            </div>
          )}

          {error && <FieldError>{error}</FieldError>}

          <div className="flex items-center gap-3 pt-4">
            {currentStep > 0 && (
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                className="px-5"
              >
                <ChevronLeft className="size-4" />
                Back
              </Button>
            )}
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 gap-1.5"
            >
              {currentStep === steps.length - 1 ? (
                loading ? (
                  "Creating profile..."
                ) : (
                  <>
                    <User className="size-4" />
                    Create profile
                  </>
                )
              ) : (
                <>
                  Next
                  <ChevronRight className="size-4" />
                </>
              )}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </div>
  )
}
