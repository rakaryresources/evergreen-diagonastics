"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LogIn } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth/client"
import type { UserWithRole } from "@/lib/auth/server"

type LoginRole = "staff" | "admin"

export function StaffAdminLogin({ role }: { role: LoginRole }) {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const isAdmin = role === "admin"

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error: signInError } = await authClient.signIn.email(
      { email, password },
      {
        onSuccess: async () => {
          const { data: session } = await authClient.getSession()
          if (!session?.user) {
            setError("Could not retrieve session")
            setLoading(false)
            return
          }

          const user = session.user as UserWithRole

          if (isAdmin) {
            if (user.role === "admin") {
              router.push("/admin")
            } else {
              setError("This account does not have admin access")
            }
          } else {
            if (user.role === "staff") {
              const res = await fetch("/api/staff/me")
              if (res.ok) {
                const staff = await res.json()
                if (staff.status === "APPROVED") {
                  router.push("/staff")
                } else if (staff.status === "REJECTED") {
                  router.push("/pending-approval?status=rejected")
                } else {
                  router.push("/pending-approval")
                }
              } else {
                router.push("/pending-approval")
              }
            } else {
              setError("This account does not have staff access")
            }
          }
          setLoading(false)
        },
        onError: (ctx) => {
          setError(ctx.error.message ?? ctx.error.code ?? "Login failed")
          setLoading(false)
        },
      },
    )

    if (signInError) {
      setError(signInError.message ?? signInError.code ?? "Login failed")
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            required
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Enter your password"
            required
          />
        </Field>
        {error && <FieldError>{error}</FieldError>}
        <Button type="submit" disabled={loading}>
          <LogIn />
          {loading
            ? "Signing in..."
            : isAdmin
              ? "Sign in as Admin"
              : "Sign in as Staff"}
        </Button>
      </FieldGroup>
    </form>
  )
}
