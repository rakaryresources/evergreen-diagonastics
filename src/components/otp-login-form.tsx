"use client"

import { useEffect, useState } from "react"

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
import { PatientOnboardingForm } from "@/components/patient-onboarding-form"

type OtpAudience = "patient" | "business"

const USE_WIDGET = true

export function OtpLoginForm({
  audience,
  className,
  initialPhone = "",
  initialStep = "phone",
}: {
  audience: OtpAudience
  className?: string
  initialPhone?: string
  initialStep?: "phone" | "otp"
}) {
  const [phone, setPhone] = useState(initialPhone)
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState<"phone" | "otp" | "onboarding">(initialStep)
  const [onboardingToken, setOnboardingToken] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [widgetLoading, setWidgetLoading] = useState(false)

  const isPatient = audience === "patient"
  const isDev =
    typeof window !== "undefined" &&
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_FORCE_REAL_OTP !== "true"

  // Load MSG91 widget script asynchronously in production/real-OTP mode
  useEffect(() => {
    if (USE_WIDGET && !isDev) {
      const urls = [
        "https://verify.msg91.com/otp-provider.js",
        "https://verify.phone91.com/otp-provider.js",
      ]
      let attemptIndex = 0

      const loadScript = () => {
        if ((window as any).initSendOTP) return

        const existingScript = document.querySelector(`script[src="${urls[attemptIndex]}"]`)
        if (existingScript) {
          return
        }

        const script = document.createElement("script")
        script.src = urls[attemptIndex]
        script.async = true
        script.onerror = () => {
          attemptIndex++
          if (attemptIndex < urls.length) {
            loadScript()
          }
        }
        document.head.appendChild(script)
      }

      loadScript()
    }
  }, [isDev])

  // Automatically trigger the widget popup if arriving with a phone number in widget mode
  useEffect(() => {
    if (USE_WIDGET && !isDev && initialStep === "otp" && phone) {
      const interval = setInterval(() => {
        if ((window as any).initSendOTP) {
          clearInterval(interval)
          triggerWidget(phone)
        }
      }, 300)
      return () => clearInterval(interval)
    }
  }, [phone, initialStep, isDev])

  function triggerWidget(phoneVal: string) {
    if (widgetLoading) return

    const widgetId = process.env.NEXT_PUBLIC_MSG91_WIDGET_ID
    const tokenAuth = process.env.NEXT_PUBLIC_MSG91_TOKEN_AUTH

    if (!widgetId || !tokenAuth) {
      setError(
        "MSG91 Widget is not configured on the client (missing NEXT_PUBLIC_MSG91_WIDGET_ID or NEXT_PUBLIC_MSG91_TOKEN_AUTH)",
      )
      return
    }

    if (typeof (window as any).initSendOTP !== "function") {
      setError("OTP service is loading. Please wait a moment and click Send OTP again.")
      return
    }

    setError(null)
    setWidgetLoading(true)

    let normalized = phoneVal.trim().replace(/\D/g, "")
    if (normalized.length === 10) {
      normalized = `91${normalized}`
    }

    const configuration = {
      widgetId,
      tokenAuth,
      identifier: normalized,
      success: async (data: any) => {
        console.log("[MSG91 Widget] success response:", data)
        setWidgetLoading(false)

        let token = ""
        if (typeof data === "string") {
          token = data
        } else if (data && typeof data === "object") {
          token = data.message || data.token || data.accessToken || JSON.stringify(data)
        }

        if (!token) {
          setError("No verification token received from MSG91 widget.")
          return
        }

        setError(null)
        setLoading(true)

        try {
          const res = await fetch("/api/auth/otp/widget-verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              accessToken: token,
              phone: phoneVal,
              audience,
            }),
          })

          setLoading(false)

          if (!res.ok) {
            const errData = await res.json().catch(() => null)
            setError(errData?.error ?? "Failed to verify access token.")
            return
          }

          const verifyData = await res.json()

          if (verifyData.accessToken && verifyData.refreshToken) {
            const supabase = createClient()
            await supabase.auth.setSession({
              access_token: verifyData.accessToken,
              refresh_token: verifyData.refreshToken,
            })
          }

          if (verifyData.needsOnboarding) {
            setOnboardingToken(verifyData.onboardingToken)
            setStep("onboarding")
            return
          }

          window.location.href = verifyData.redirectTo ?? (isPatient ? "/patient" : "/business")
        } catch (err: any) {
          setLoading(false)
          setError(err?.message ?? "An error occurred during verification.")
        }
      },
      failure: (error: any) => {
        console.warn("[MSG91 Widget] failure response:", error)
        setWidgetLoading(false)

        const isCancellation = !error || (typeof error === "object" && Object.keys(error).length === 0)

        if (isCancellation) {
          setError("Verification was cancelled. Please try again.")
          setStep("phone")
          setOtp("")
          return
        }

        const errMsg = typeof error === "string" ? error : error?.message || "OTP verification failed."
        if (errMsg.toLowerCase().includes("network-error") || errMsg.toLowerCase().includes("network_error")) {
          setError(
            "Network error: Captcha (hCaptcha) failed to load on localhost. Please disable CAPTCHA validation in your MSG91 Widget Dashboard settings, or use a local custom domain in your hosts file."
          )
        } else {
          setError(errMsg)
        }
      },
    }

    try {
      ;(window as any).initSendOTP(configuration)
      setStep("otp")
    } catch (err: any) {
      setWidgetLoading(false)
      setError("Failed to initialize OTP widget: " + err.message)
    }
  }

  async function requestOtpApi(e?: React.FormEvent) {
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

  async function requestOtp(e?: React.FormEvent) {
    e?.preventDefault()
    if (USE_WIDGET && !isDev) {
      triggerWidget(phone)
    } else {
      await requestOtpApi(e)
    }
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
      setOnboardingToken(data.onboardingToken)
      setStep("onboarding")
      return
    }

    window.location.href = data.redirectTo ?? (isPatient ? "/patient" : "/business")
  }

  function handleBack() {
    setStep("phone")
    setOtp("")
    setError(null)
  }

  if (step === "onboarding" && onboardingToken) {
    if (!isPatient) {
      return (
        <div className={cn("flex flex-col gap-6", className)}>
          <Card className="overflow-hidden p-0">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Account not set up</h1>
                <p className="text-balance text-muted-foreground">
                  Your business account hasn&apos;t been set up yet. Please contact your administrator to get access.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )
    }
    return (
      <div className={cn("flex flex-col gap-6", className)}>
        <PatientOnboardingForm onboardingToken={onboardingToken} phone={phone} />
      </div>
    )
  }

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={step === "phone" ? requestOtp : verifyOtp}>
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
                USE_WIDGET && !isDev ? (
                  <div className="flex flex-col items-center gap-4 py-4 text-center">
                    <div className="rounded-full bg-primary/10 p-3 text-primary animate-pulse">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <FieldDescription>
                      We have opened the verification popup. Please complete the verification there.
                    </FieldDescription>
                    <div className="flex flex-col gap-2 w-full mt-2">
                      <Button
                        type="button"
                        onClick={() => triggerWidget(phone)}
                        disabled={widgetLoading || loading}
                        className="w-full"
                      >
                        {widgetLoading ? "Opening..." : "Reopen Verification Popup"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleBack}
                        className="w-full"
                        disabled={loading}
                      >
                        Change Phone Number
                      </Button>
                    </div>
                  </div>
                ) : (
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
                )
              )}

              {error && <FieldError>{error}</FieldError>}

              {/* Only show default action buttons in non-widget or dev mode when on otp step */}
              {!(step === "otp" && USE_WIDGET && !isDev) && (
                <div className="flex gap-2">
                  {step === "otp" && (
                    <Button type="button" variant="outline" onClick={handleBack}>
                      Back
                    </Button>
                  )}
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? "Please wait..." : step === "phone" ? "Send OTP" : "Verify OTP"}
                  </Button>
                </div>
              )}
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            <img
              src="/login-bg.svg"
              alt="Evergreen"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
