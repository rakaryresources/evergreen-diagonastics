import { type NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

const PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/services",
  "/login",
  "/login/admin",
  "/login/employee",
  "/login/patient",
  "/login/business",
  "/signup",
  "/signup/patient",
  "/verify-otp",
  "/onboarding",
  "/onboarding/patient",
  "/employee/login",
  "/employee/register",
]

const ROLE_ROUTE_PREFIXES: Record<string, string[]> = {
  super_admin: ["/admin"],
  admin: ["/admin"],
  employee: ["/employee"],
  business: ["/business"],
  patient: ["/patient"],
}

const PUBLIC_API_PREFIXES = [
  "/api/auth",
  "/api/webhooks",
  "/api/patient/onboard",
  
  "/api/admin/bootstrap",
]

const API_ROLE_PREFIXES: Record<string, string[]> = {
  super_admin: ["/api/admin"],
  admin: ["/api/admin"],
  employee: ["/api/employee"],
  business: ["/api/business"],
  patient: [],
}

function isPublic(path: string) {
  return PUBLIC_PATHS.some((p) => path === p || path.startsWith(p + "/"))
}

function getAllowedPrefixes(role: string | null) {
  if (!role) return []
  return ROLE_ROUTE_PREFIXES[role] ?? []
}

function getAllowedApiPrefixes(role: string | null) {
  if (!role) return []
  return API_ROLE_PREFIXES[role] ?? []
}

function getDefaultRedirect(role: string | null) {
  switch (role) {
    case "super_admin":
    case "admin":
      return "/admin"
    case "employee":
      return "/employee"
    case "business":
      return "/business"
    case "patient":
      return "/patient"
    default:
      return "/login"
  }
}

function setAuthHeaders(
  headers: Headers,
  user: { id: string; email?: string | null; app_metadata?: Record<string, unknown>; user_metadata?: Record<string, unknown> },
  role: string,
) {
  const name =
    (user.app_metadata?.name as string) ??
    (user.user_metadata?.name as string) ??
    user.email?.split("@")[0] ??
    null

  headers.set("x-auth-user-id", user.id)
  headers.set("x-auth-user-email", user.email ?? "")
  headers.set("x-auth-user-role", role)
  if (name) headers.set("x-auth-user-name", name)
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  if (isPublic(pathname)) {
    return NextResponse.next()
  }

  if (PUBLIC_API_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  let response = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })
          response = NextResponse.next({ request })
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options)
          })
        },
      },
    },
  )

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.redirect(new URL("/login", request.url))
  }

  const role = (user.app_metadata?.role as string) ?? null

  const requestHeaders = new Headers(request.headers)
  requestHeaders.delete("x-auth-user-id")
  requestHeaders.delete("x-auth-user-email")
  requestHeaders.delete("x-auth-user-role")
  requestHeaders.delete("x-auth-user-name")
  setAuthHeaders(requestHeaders, user, role ?? "")
  response = NextResponse.next({ request: { headers: requestHeaders } })

  if (pathname.startsWith("/api/")) {
    const allowedApiPrefixes = getAllowedApiPrefixes(role)
    const protectedApiPrefixes = Object.values(API_ROLE_PREFIXES).flat()
    const isProtectedApi = protectedApiPrefixes.some((prefix) => pathname.startsWith(prefix))
    const hasApiAccess = allowedApiPrefixes.some((prefix) => pathname.startsWith(prefix))

    if (isProtectedApi && !hasApiAccess) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    return response
  }

  if (pathname.startsWith("/login") || pathname.startsWith("/signup")) {
    return NextResponse.redirect(new URL(getDefaultRedirect(role), request.url))
  }

  const allowedPrefixes = getAllowedPrefixes(role)
  const hasAccess = allowedPrefixes.some((prefix) => pathname.startsWith(prefix))

  if (!hasAccess) {
    return NextResponse.redirect(new URL(getDefaultRedirect(role), request.url))
  }

  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}