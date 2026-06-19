"use client"

import { useState } from "react"
import { signIn } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")
    setPending(true)

    const result = await signIn.email({ email, password })

    if (result.error) {
      setError(result.error.message || "Invalid credentials")
      setPending(false)
      return
    }

    window.location.href = "/admin"
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block space-y-2 text-sm font-medium text-[#234135]">
        <span>Email</span>
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@evergreen.com"
          required
          className="h-11 rounded-2xl border-black/10 bg-white px-4 text-[#132a23] placeholder:text-[#7b8d85]"
        />
      </label>

      <label className="block space-y-2 text-sm font-medium text-[#234135]">
        <span>Password</span>
        <Input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          required
          className="h-11 rounded-2xl border-black/10 bg-white px-4 text-[#132a23] placeholder:text-[#7b8d85]"
        />
      </label>

      {error && (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={pending}
        className="h-12 w-full rounded-full bg-[#16362f] text-sm font-semibold text-[#f6f2ea] hover:bg-[#16362f]/95"
      >
        {pending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  )
}