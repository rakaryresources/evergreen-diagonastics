"use client"

import { useEffect } from "react"

function isThirdPartyError(event: ErrorEvent | PromiseRejectionEvent | Error) {
  const msg = event instanceof ErrorEvent
    ? event.message
    : event instanceof PromiseRejectionEvent
      ? String(event.reason ?? "")
      : event instanceof Error
        ? event.message
        : String(event)

  return /hcaptcha|msg91|verify\.msg91|recaptcha|googleapis\.com\/recaptcha/i.test(msg)
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    if (isThirdPartyError(error)) return
    console.error(error)
  }, [error])

  if (isThirdPartyError(error)) {
    return null
  }

  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex", minHeight: "100vh", alignItems: "center", justifyContent: "center", padding: "1.5rem" }}>
          <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 600 }}>Something went wrong</h2>
            <p style={{ color: "#666", fontSize: "0.875rem", marginTop: "0.5rem" }}>
              An unexpected error occurred. Please refresh the page.
            </p>
            <button
              onClick={reset}
              style={{ marginTop: "1rem", padding: "0.5rem 1rem", border: "1px solid #ccc", borderRadius: "0.375rem", background: "#fff", cursor: "pointer" }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}