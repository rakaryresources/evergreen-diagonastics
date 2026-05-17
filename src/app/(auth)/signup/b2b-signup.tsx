"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function B2BSignup() {
  const [businessName, setBusinessName] = useState("")
  const [contactPhone, setContactPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!businessName.trim() || !contactPhone.trim()) {
      setError("Business name and phone are required")
      return
    }

    setError(null)
    setLoading(true)

    const res = await fetch("/api/auth/otp/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone: contactPhone, audience: "b2b" }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Could not send OTP")
      return
    }

    window.location.href = `/verify-otp?audience=b2b&phone=${encodeURIComponent(contactPhone)}&businessName=${encodeURIComponent(businessName)}`
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="business-name">Business name</FieldLabel>
          <Input
            id="business-name"
            value={businessName}
            onChange={(event) => setBusinessName(event.target.value)}
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="business-phone">Contact phone</FieldLabel>
          <Input
            id="business-phone"
            type="tel"
            inputMode="tel"
            value={contactPhone}
            onChange={(event) => setContactPhone(event.target.value)}
            placeholder="9876543210"
            required
          />
          <FieldDescription>
            B2B access is verified with the registered contact number.
          </FieldDescription>
        </Field>
        {error && <FieldError>{error}</FieldError>}
        <Button type="submit" disabled={loading}>
          {loading ? "Sending OTP..." : "Continue with OTP"}
        </Button>
      </FieldGroup>
    </form>
  )
}
