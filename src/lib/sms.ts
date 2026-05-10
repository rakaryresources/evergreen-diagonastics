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
    return { error: "MSG91 not configured" }
  }

  const res = await fetch(MSG91_BASE + "/sendOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, identifier: phone }),
  })

  const data = (await res.json().catch(() => null)) as Msg91SendOtpResponse | null

  if (!res.ok && !data?.request_id && data?.type !== "success") {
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
    return { error: "MSG91 not configured" }
  }

  const res = await fetch(MSG91_BASE + "/verifyOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, reqId, otp }),
  })

  const data = (await res.json().catch(() => null)) as Msg91VerifyOtpResponse | null

  if (!res.ok && data?.type !== "success") {
    return { error: data?.message ?? data?.type ?? "Invalid OTP" }
  }

  return { ok: true }
}

export async function retryOtp(reqId: string): Promise<{ ok: true } | { error: string }> {
  const authKey = getAuthKey()
  const widgetId = getWidgetId()

  if (!isConfigured()) {
    return { error: "MSG91 not configured" }
  }

  const res = await fetch(MSG91_BASE + "/retryOtp", {
    method: "POST",
    headers: {
      authkey: authKey,
      "content-type": "application/json",
    },
    body: JSON.stringify({ widgetId, reqId }),
  })

  if (!res.ok) {
    return { error: "Failed to retry OTP" }
  }

  return { ok: true }
}
