"use client"

import { useState } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const USE_WIDGET = true

export function PatientSignup() {
  const [phone, setPhone] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!phone.trim()) {
      setError("Phone number is required")
      return
    }

    setError(null)
    setLoading(true)

    const res = await fetch("/api/auth/otp/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, audience: "patient" }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Could not send OTP")
      return
    }

    window.location.href = `/verify-otp?audience=patient&phone=${encodeURIComponent(phone)}`
  }

  return (
    <form onSubmit={handleSubmit}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="patient-phone">Patient phone</FieldLabel>
          <Input
            id="patient-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="9876543210"
            required
          />
          <FieldDescription>
            Existing patients can continue with OTP verification.
          </FieldDescription>
        </Field>
        {error && <FieldError>{error}</FieldError>}
        <Button type="submit" disabled={loading}>
          {loading && <Spinner data-icon="inline-start" />}
          {loading ? "Sending OTP..." : "Continue with OTP"}
        </Button>
        <FieldDescription className="text-center">
          Already registered?{" "}
          <Link href="/login/patient" className="underline underline-offset-2 hover:text-foreground">
            Login here
          </Link>
        </FieldDescription>
      </FieldGroup>
    </form>
  )
}