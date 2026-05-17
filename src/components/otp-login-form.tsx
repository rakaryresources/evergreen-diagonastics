"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp"
import { createClient } from "@/lib/supabase/client"

type OtpAudience = "patient" | "b2b"

export function OtpLoginForm({
  audience,
  className,
  initialPhone = "",
  initialStep = "phone",
  extraParams,
}: {
  audience: OtpAudience
  className?: string
  initialPhone?: string
  initialStep?: "phone" | "otp"
  extraParams?: Record<string, string>
}) {
  const [phone, setPhone] = useState(initialPhone)
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp">(initialStep)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)

  const isPatient = audience === "patient"

  async function requestOtp(e?: React.FormEvent) {
    e?.preventDefault()

    if (!phone.trim()) {
      setError("Phone number is required")
      return
    }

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

  async function retryOtp() {
    setError(null)
    setResending(true)

    const res = await fetch("/api/auth/otp/retry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, audience }),
    })

    setResending(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Could not resend OTP")
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault()

    if (otp.length < 6) {
      setError("Please enter the complete OTP")
      return
    }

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

    const data = await res.json()

    if (data.accessToken && data.refreshToken) {
      const supabase = createClient()
      await supabase.auth.setSession({
        access_token: data.accessToken,
        refresh_token: data.refreshToken,
      })
    }

    if (data.needsOnboarding) {
      const onboardingPath = isPatient ? "/onboarding/user" : "/onboarding/b2b"
      const extraQuery = extraParams
        ? "&" + new URLSearchParams(extraParams).toString()
        : ""
      window.location.href = `${onboardingPath}?token=${encodeURIComponent(data.onboardingToken)}&phone=${encodeURIComponent(phone)}${extraQuery}`
      return
    }

    window.location.href = data.redirectTo ?? (isPatient ? "/user" : "/b2b")
  }

  function handleBack() {
    setStep("phone")
    setOtp("")
    setError(null)
  }

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form
            className="p-6 md:p-8"
            onSubmit={step === "phone" ? requestOtp : verifyOtp}
          >
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">
                  {isPatient ? "Patient Login" : "Business Login"}
                </h1>
                <p className="text-balance text-muted-foreground">
                  {isPatient
                    ? "Login with OTP sent to your phone."
                    : "Login with OTP sent to your registered phone."}
                </p>
              </div>

              {step === "phone" && (
                <Field>
                  <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                  <Input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </Field>
              )}

              {step === "otp" && (
                <Field>
                  <FieldLabel>One-time password</FieldLabel>
                  <InputOTP
                    maxLength={6}
                    value={otp}
                    onChange={setOtp}
                    containerClassName="justify-center"
                  >
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                  <FieldDescription>
                    Enter the 6 digit code sent to {phone}.{" "}
                    <button
                      type="button"
                      className="underline underline-offset-2 hover:text-foreground disabled:opacity-50"
                      onClick={retryOtp}
                      disabled={resending}
                    >
                      {resending ? "Resending..." : "Resend"}
                    </button>
                  </FieldDescription>
                </Field>
              )}

              {error && <FieldError>{error}</FieldError>}

              <div className="flex gap-2">
                {step === "otp" && (
                  <Button type="button" variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                )}
                <Button type="submit" disabled={loading} className="flex-1">
                  {loading
                    ? "Please wait..."
                    : step === "phone"
                      ? "Send OTP"
                      : "Verify OTP"}
                </Button>
              </div>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            <img
              src="/placeholder.svg"
              alt="Evergreen"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
