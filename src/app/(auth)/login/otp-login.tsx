"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type OtpAudience = "patient" | "b2b"

const audienceConfig: Record<OtpAudience, { label: string; callbackURL: string }> = {
  patient: {
    label: "Patient",
    callbackURL: "/user",
  },
  b2b: {
    label: "B2B",
    callbackURL: "/b2b",
  },
}

export function OtpLogin({
  defaultAudience = "patient",
  initialPhone = "",
  initialStep = "phone",
}: {
  defaultAudience?: OtpAudience
  initialPhone?: string
  initialStep?: "phone" | "otp"
}) {
  const router = useRouter()
  const [audience, setAudience] = useState<OtpAudience>(defaultAudience)
  const [phone, setPhone] = useState(initialPhone)
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp">(initialStep)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function requestOtp(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const res = await fetch("/api/auth/otp/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, audience }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Could not send OTP")
      return
    }

    setStep("otp")
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const res = await fetch("/api/auth/otp/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp, audience }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Invalid OTP")
      return
    }

    router.push(audienceConfig[audience].callbackURL)
  }

  return (
    <form onSubmit={step === "phone" ? requestOtp : verifyOtp}>
      <FieldGroup>
        <div className="grid grid-cols-2 gap-2">
          {(["patient", "b2b"] as OtpAudience[]).map((nextAudience) => (
            <Button
              key={nextAudience}
              type="button"
              variant={audience === nextAudience ? "default" : "outline"}
              onClick={() => setAudience(nextAudience)}
            >
              {audienceConfig[nextAudience].label}
            </Button>
          ))}
        </div>
        <Field>
          <FieldLabel htmlFor="phone">Phone</FieldLabel>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="9876543210"
            required
          />
        </Field>
        {step === "otp" && (
          <Field>
            <FieldLabel htmlFor="otp">OTP</FieldLabel>
            <Input
              id="otp"
              inputMode="numeric"
              value={otp}
              onChange={(event) => setOtp(event.target.value)}
              placeholder="123456"
              required
            />
            <FieldDescription>
              Enter the 6 digit code sent to {phone}.
            </FieldDescription>
          </Field>
        )}
        {error && <FieldError>{error}</FieldError>}
        <Button type="submit" disabled={loading}>
          {loading ? "Please wait..." : step === "phone" ? "Send OTP" : "Verify OTP"}
        </Button>
      </FieldGroup>
    </form>
  )
}
