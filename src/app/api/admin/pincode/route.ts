import { NextResponse } from "next/server"
import { requireAdminFromRequest } from "@/lib/auth/rbac"

export async function GET(request: Request) {
  try {
    requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const url = new URL(request.url)
  const pincode = url.searchParams.get("pincode")?.trim() ?? ""

  if (!/^\d{6}$/.test(pincode)) {
    return NextResponse.json({ error: "Invalid pincode" }, { status: 400 })
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 8000)

  try {
    const res = await fetch(`https://api.postalpincode.in/pincode/${pincode}`, {
      signal: controller.signal,
      headers: { accept: "application/json" },
      cache: "no-store",
    })

    if (!res.ok) {
      return NextResponse.json(
        { error: `HTTP ${res.status}: ${res.statusText}` },
        { status: 502 },
      )
    }

    const contentType = res.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      return NextResponse.json({ error: "Unexpected response type" }, { status: 502 })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === "AbortError"
    return NextResponse.json(
      { error: isAbort ? "Pincode lookup timed out" : "Failed to fetch pincode" },
      { status: isAbort ? 504 : 502 },
    )
  } finally {
    clearTimeout(timeoutId)
  }
}
