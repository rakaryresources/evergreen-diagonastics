"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { UserPlus, CheckCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth/client"

export function StaffSignupForm() {
  const router = useRouter()
  const [firstName, setFirstName] = useState("")
  const [middleName, setMiddleName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { data, error: signUpError } = await authClient.signUp.email({
      name: `${firstName} ${lastName}`.trim(),
      email,
      password,
    })

    if (signUpError || !data) {
      setError(signUpError?.message ?? signUpError?.code ?? "Signup failed")
      setLoading(false)
      return
    }

    const res = await fetch("/api/staff/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, middleName, lastName, phone }),
    })

    if (!res.ok) {
      const errData = await res.json().catch(() => null)
      setError(errData?.error ?? "Failed to create staff profile")
      setLoading(false)
      return
    }

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="flex flex-col items-center gap-4 py-6 text-center">
        <CheckCircle className="h-12 w-12 text-emerald-500" />
        <div>
          <p className="text-lg font-semibold">Registration submitted!</p>
          <p className="text-sm text-muted-foreground mt-1">
            Your account is pending admin approval. You will be able to sign in
            once an administrator approves your request.
          </p>
        </div>
        <Button onClick={() => router.push("/login")}>Go to Sign In</Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSignup}>
      <FieldGroup>
        <div className="grid grid-cols-3 gap-2">
          <Field>
            <FieldLabel htmlFor="firstName">First name</FieldLabel>
            <Input
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="John"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="middleName">Middle name</FieldLabel>
            <Input
              id="middleName"
              value={middleName}
              onChange={(e) => setMiddleName(e.target.value)}
              placeholder="(optional)"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="lastName">Last name</FieldLabel>
            <Input
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Doe"
              required
            />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="phone">Phone</FieldLabel>
          <Input
            id="phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="9876543210"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 8 characters"
            minLength={8}
            required
          />
          <FieldDescription>Must be at least 8 characters.</FieldDescription>
        </Field>
        {error && <FieldError>{error}</FieldError>}
        <Button type="submit" disabled={loading}>
          <UserPlus />
          {loading ? "Creating account..." : "Create Staff Account"}
        </Button>
      </FieldGroup>
    </form>
  )
}
