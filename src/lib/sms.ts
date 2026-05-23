const MSG91_BASE_URLS = [
  "https://control.msg91.com/api/v5",
  "https://api.msg91.com/api/v5",
]
const MSG91_WIDGET_CONTROL_BASE = "https://control.msg91.com/api/v5/widget"

type Msg91Response = {
  type?: string
  message?: string
  request_id?: string
  requestId?: string
  [key: string]: unknown
}

function getAuthKey() {
  return process.env.MSG91_AUTH_KEY ?? ""
}

function getTemplateId() {
  return process.env.MSG91_OTP_TEMPLATE_ID ?? ""
}

function getOtpLength() {
  const parsed = Number.parseInt(process.env.MSG91_OTP_LENGTH ?? "6", 10)
  if (!Number.isFinite(parsed)) return 6
  return Math.min(9, Math.max(4, parsed))
}

function getOtpExpiryMinutes() {
  const parsed = Number.parseInt(process.env.MSG91_OTP_EXPIRY_MINUTES ?? "5", 10)
  if (!Number.isFinite(parsed)) return 5
  return Math.min(60, Math.max(1, parsed))
}

function normalizeMobile(phone: string) {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) return `91${digits}`
  return digits
}

function maskPhone(phone: string) {
  if (!phone) return ""
  return phone.slice(-4).padStart(phone.length, "*")
}

function isSuccess(data: Msg91Response | null, status: number) {
  const type = typeof data?.type === "string" ? data.type.toLowerCase() : ""
  return status >= 200 && status < 300 && (type === "" || type === "success")
}

async function postWithFallback(
  path: string,
  body: Record<string, unknown>,
): Promise<{ ok: true; data: Msg91Response | null } | { ok: false; error: string }> {
  const authKey = getAuthKey()
  let lastError = "MSG91 request failed"

  for (const baseUrl of MSG91_BASE_URLS) {
    const url = new URL(baseUrl + path)

    try {
      const res = await fetch(url.toString(), {
        method: "POST",
        headers: {
          authkey: authKey,
          "content-type": "application/json",
        },
        body: JSON.stringify(body),
      })

      const data = (await res.json().catch(() => null)) as Msg91Response | null

      if (isSuccess(data, res.status)) {
        return { ok: true, data }
      }

      lastError = data?.message ?? data?.type ?? `MSG91 request failed (${res.status})`
      console.error("[MSG91] request failed", {
        endpoint: url.toString(),
        status: res.status,
        body: data,
      })
    } catch (err: any) {
      lastError = err?.message ?? "Network error while calling MSG91"
      console.error("[MSG91] request error", {
        endpoint: url.toString(),
        error: err,
      })
    }
  }

  return { ok: false, error: lastError }
}

async function getWithFallback(
  path: string,
  queryParams: Record<string, string>,
): Promise<{ ok: true; data: Msg91Response | null } | { ok: false; error: string }> {
  const authKey = getAuthKey()
  let lastError = "MSG91 request failed"

  for (const baseUrl of MSG91_BASE_URLS) {
    const url = new URL(baseUrl + path)
    for (const [key, val] of Object.entries(queryParams)) {
      url.searchParams.append(key, val)
    }

    try {
      const res = await fetch(url.toString(), {
        method: "GET",
        headers: {
          authkey: authKey,
        },
      })

      const data = (await res.json().catch(() => null)) as Msg91Response | null

      if (isSuccess(data, res.status)) {
        return { ok: true, data }
      }

      lastError = data?.message ?? data?.type ?? `MSG91 request failed (${res.status})`
      console.error("[MSG91] request failed", {
        endpoint: url.toString(),
        status: res.status,
        body: data,
      })
    } catch (err: any) {
      lastError = err?.message ?? "Network error while calling MSG91"
      console.error("[MSG91] request error", {
        endpoint: url.toString(),
        error: err,
      })
    }
  }

  return { ok: false, error: lastError }
}

export async function sendOtp(
  phone: string,
  otp?: string,
): Promise<{ reqId: string } | { error: string }> {
  const authKey = getAuthKey()
  const templateId = getTemplateId()

  if (!authKey) {
    return { error: "MSG91 not configured (missing MSG91_AUTH_KEY)" }
  }

  if (!templateId) {
    return { error: "MSG91 not configured (missing MSG91_OTP_TEMPLATE_ID)" }
  }

  const mobile = normalizeMobile(phone)
  const masked = maskPhone(mobile)

  if (otp) {
    console.log("[MSG91] direct sendOtp request →", {
      mobile: masked,
      templateId,
      otp: otp.replace(/\d(?=\d{2})/g, "*"),
    })
  } else {
    console.log("[MSG91] direct sendOtp request →", {
      mobile: masked,
      templateId,
      note: "sending without custom OTP (MSG91 will generate OTP)",
    })
  }

  const result = await postWithFallback("/otp", {
    authkey: authKey,
    mobile,
    ...(otp ? { otp } : {}),
    template_id: templateId,
    otp_length: String(getOtpLength()),
    otp_expiry: String(getOtpExpiryMinutes()),
  })

  if (!result.ok) {
    return { error: result.error }
  }

  const reqId =
    (result.data?.request_id as string | undefined) ??
    (result.data?.requestId as string | undefined) ??
    (typeof result.data?.message === "string" ? result.data.message : "") ??
    ""

  return { reqId }
}

export async function verifyOtp(
  phone: string,
  otp: string,
): Promise<{ ok: true } | { error: string }> {
  const authKey = getAuthKey()

  if (!authKey) {
    return { error: "MSG91 not configured (missing MSG91_AUTH_KEY)" }
  }

  const mobile = normalizeMobile(phone)
  const masked = maskPhone(mobile)

  console.log("[MSG91] verifyOtp request →", {
    mobile: masked,
  })

  const result = await getWithFallback("/otp/verify", {
    mobile,
    otp,
  })

  if (!result.ok) {
    return { error: result.error || "Invalid OTP" }
  }

  return { ok: true }
}

export async function retryOtp(
  phone: string,
  retryType: "text" | "voice" = "text",
): Promise<{ ok: true } | { error: string }> {
  const authKey = getAuthKey()

  if (!authKey) {
    return { error: "MSG91 not configured (missing MSG91_AUTH_KEY)" }
  }

  const mobile = normalizeMobile(phone)
  const masked = maskPhone(mobile)

  console.log("[MSG91] retryOtp request →", {
    mobile: masked,
    retryType,
  })

  const result = await getWithFallback("/otp/retry", {
    mobile,
    retrytype: retryType,
  })

  if (!result.ok) {
    return { error: result.error || "Failed to retry OTP" }
  }

  return { ok: true }
}

type Msg91VerifyTokenResponse = {
  type?: string
  message?: string
  identifier?: string
  code?: string | number
}

export async function verifyAccessToken(
  accessToken: string,
): Promise<{ phone: string } | { error: string }> {
  const authKey = getAuthKey()

  if (!authKey) {
    return { error: "MSG91 auth key not configured" }
  }

  try {
    const res = await fetch(`${MSG91_WIDGET_CONTROL_BASE}/verifyAccessToken`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        authkey: authKey,
        "access-token": accessToken,
      }),
    })

    const data = (await res.json().catch(() => null)) as Msg91VerifyTokenResponse | null
    const type = typeof data?.type === "string" ? data.type.toLowerCase() : ""

    if (!res.ok || type !== "success") {
      if (String(data?.code) === "418") {
        return { error: "IP not whitelisted in MSG91 dashboard (Error 418)" }
      }
      return { error: data?.message ?? data?.type ?? "Invalid access token" }
    }

    return { phone: data?.identifier ?? "" }
  } catch (err: any) {
    return { error: err?.message ?? "Failed to verify access token" }
  }
}
