import { type NextRequest, NextResponse } from "next/server"

const PUBLIC_PATHS = ["/", "/login", "/doctors", "/tests", "/lab-tests", "/clinics", "/cart", "/medicine", "/terms", "/privacy", "/contact", "/help", "/about"]
const PUBLIC_API_PATHS = ["/api/auth", "/api/inquiries/export"]

function isPublicPath(pathname: string) {
  return (
    PUBLIC_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`)) ||
    PUBLIC_API_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`))
  )
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/static") ||
    pathname.includes(".")
  ) {
    return NextResponse.next()
  }

  if (isPublicPath(pathname)) {
    return NextResponse.next()
  }

  const sessionCookie =
    request.cookies.get("better-auth.session_token") ||
    request.cookies.get("__Secure-better-auth.session_token")

  if (!sessionCookie?.value) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
