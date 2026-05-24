"use client"

import { useEffect } from "react"

export function ThirdPartyErrorSuppression() {
  useEffect(() => {
    function handleError(event: ErrorEvent) {
      if (/hcaptcha|msg91|verify\.msg91|recaptcha/i.test(event.message || "")) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
      if (event.filename && /hcaptcha|msg91|verify\.msg91/i.test(event.filename)) {
        event.preventDefault()
        event.stopPropagation()
        return
      }
    }

    function handleRejection(event: PromiseRejectionEvent) {
      const reason = String(event.reason ?? "")
      const stack = event.reason instanceof Error ? event.reason.stack ?? "" : ""
      if (/hcaptcha|msg91|verify\.msg91|recaptcha/i.test(reason + stack)) {
        event.preventDefault()
        event.stopPropagation()
      }
    }

    window.addEventListener("error", handleError, true)
    window.addEventListener("unhandledrejection", handleRejection, true)

    return () => {
      window.removeEventListener("error", handleError, true)
      window.removeEventListener("unhandledrejection", handleRejection, true)
    }
  }, [])

  return null
}