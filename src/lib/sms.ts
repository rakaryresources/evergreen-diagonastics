const MSG91_BASE = "https://api.msg91.com/api/v5/widget"

function getAuthKey() {
  return process.env.MSG91_AUTH_KEY ?? ""
}

function getWidgetId() {
  return process.env.MSG91_WIDGET_ID ?? ""
}

function isConfigured() {
  return Boolean(getAuthKey() && getWidgetId())
}

type Msg91SendOtpResponse = {
  request_id?: string
  type?: string
  message?: string
}

type Msg91VerifyOtpResponse = {
  message?: string
  type?: string
}

export async function sendOtp(phone: string): Promise<{ reqId: string } | { error: string }> {
  const authKey = getAuthKey()
  const widgetId = getWidgetId()

  if (!isConfigured()) {
    console.warn("[MSG91] sendOtp skipped — MSG91 not configured (missing AUTH_KEY or WIDGET_ID)")
    return { error: "MSG91 not configured" }
  }

  const maskedPhone = phone.slice(-4).padStart(phone.length, "*")

  console.log("[MSG91] sendOtp request →", {
    widgetId,
    identifier: maskedPhone,
  })

  const res = await fetch(MSG91_BASE + "/sendOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, identifier: phone }),
  })

  const data = (await res.json().catch(() => null)) as Msg91SendOtpResponse | null

  console.log("[MSG91] sendOtp response ←", {
    status: res.status,
    type: data?.type,
    message: data?.message,
    hasReqId: Boolean(data?.request_id),
  })

  if (!res.ok && !data?.request_id && data?.type !== "success") {
    console.error("[MSG91] sendOtp failed", {
      status: res.status,
      body: data,
    })
    return { error: data?.message ?? data?.type ?? "Failed to send OTP" }
  }

  return { reqId: data?.request_id ?? "" }
}

export async function verifyOtp(
  reqId: string,
  otp: string,
): Promise<{ ok: true } | { error: string }> {
  const authKey = getAuthKey()
  const widgetId = getWidgetId()

  if (!isConfigured()) {
    console.warn("[MSG91] verifyOtp skipped — MSG91 not configured")
    return { error: "MSG91 not configured" }
  }

  console.log("[MSG91] verifyOtp request →", {
    widgetId,
    reqId: reqId.slice(0, 8) + "...",
  })

  const res = await fetch(MSG91_BASE + "/verifyOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, reqId, otp }),
  })

  const data = (await res.json().catch(() => null)) as Msg91VerifyOtpResponse | null

  console.log("[MSG91] verifyOtp response ←", {
    status: res.status,
    type: data?.type,
    message: data?.message,
  })

  if (!res.ok && data?.type !== "success") {
    console.error("[MSG91] verifyOtp failed", {
      status: res.status,
      body: data,
    })
    return { error: data?.message ?? data?.type ?? "Invalid OTP" }
  }

  return { ok: true }
}

export async function retryOtp(reqId: string): Promise<{ ok: true } | { error: string }> {
  const authKey = getAuthKey()
  const widgetId = getWidgetId()

  if (!isConfigured()) {
    console.warn("[MSG91] retryOtp skipped — MSG91 not configured")
    return { error: "MSG91 not configured" }
  }

  console.log("[MSG91] retryOtp request →", {
    widgetId,
    reqId: reqId.slice(0, 8) + "...",
  })

  const res = await fetch(MSG91_BASE + "/retryOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, reqId }),
  })

  console.log("[MSG91] retryOtp response ←", {
    status: res.status,
  })

  if (!res.ok) {
    const body = await res.json().catch(() => null)
    console.error("[MSG91] retryOtp failed", {
      status: res.status,
      body,
    })
    return { error: "Failed to retry OTP" }
  }

  return { ok: true }
}
