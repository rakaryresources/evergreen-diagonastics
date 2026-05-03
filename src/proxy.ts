import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const publicPaths = ["/login", "/signup", "/verify-otp", "/api/auth", "/pending-approval", "/_next/static", "/favicon.ico"]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isPublic = publicPaths.some((p) => pathname.startsWith(p))
  if (isPublic || pathname === "/") {
    return NextResponse.next()
  }

  const sessionCookie =
    request.cookies.get("better-auth.session_token") ||
    request.cookies.get("better-auth.session")

  if (!sessionCookie?.value) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(loginUrl)
  }

  try {
    const origin = request.nextUrl.origin
    const res = await fetch(`${origin}/api/auth/get-session`, {
      headers: {
        cookie: request.headers.get("cookie") ?? "",
      },
    })

    if (!res.ok) {
      const loginUrl = new URL("/login", request.url)
      return NextResponse.redirect(loginUrl)
    }

    const session = await res.json()
    const user = session?.user

    if (!user) {
      const loginUrl = new URL("/login", request.url)
      return NextResponse.redirect(loginUrl)
    }

    if (pathname.startsWith("/admin") && user.role !== "admin") {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    if (pathname.startsWith("/b2b") && user.role !== "b2b") {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    if (pathname.startsWith("/user") && user.role !== "user") {
      return NextResponse.redirect(new URL("/login", request.url))
    }

    if (pathname.startsWith("/staff")) {
      if (user.role !== "staff") {
        return NextResponse.redirect(new URL("/login", request.url))
      }
      const staffRes = await fetch(`${origin}/api/staff/me`, {
        headers: {
          cookie: request.headers.get("cookie") ?? "",
        },
      })
      if (staffRes.ok) {
        const staff = await staffRes.json()
        if (staff.status !== "APPROVED") {
          return NextResponse.redirect(new URL("/pending-approval", request.url))
        }
      } else {
        return NextResponse.redirect(new URL("/pending-approval", request.url))
      }
    }
  } catch {
    const loginUrl = new URL("/login", request.url)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
