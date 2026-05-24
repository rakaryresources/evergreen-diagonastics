"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

function isThirdPartyError(error: Error) {
  const msg = error.message ?? ""
  const stack = error.stack ?? ""
  return /hcaptcha|msg91|verify\.msg91|recaptcha|googleapis\.com\/recaptcha/i.test(msg + stack)
}

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    if (!isThirdPartyError(error)) {
      console.error(error)
    }
  }, [error])

  if (isThirdPartyError(error)) {
    return null
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-6">
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="space-y-2">
          <p className="text-6xl font-bold tracking-tighter text-muted-foreground/30">
            !
          </p>
          <h1 className="text-2xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="text-sm text-muted-foreground max-w-sm">
            An unexpected error occurred. Please try again or contact support if the
            problem persists.
          </p>
          {error.digest && (
            <p className="text-xs text-muted-foreground/50">
              Error ID: {error.digest}
            </p>
          )}
        </div>
        <Button onClick={reset}>Try again</Button>
      </div>
    </div>
  )
}
