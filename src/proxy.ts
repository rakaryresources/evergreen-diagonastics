import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { createServerClient } from "@supabase/ssr"

const publicPaths = [
  "/login",
  "/signup",
  "/verify-otp",
  "/api/auth",
  "/pending-approval",
  "/_next/static",
  "/favicon.ico",
]

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isPublic = publicPaths.some((p) => pathname.startsWith(p))
  if (isPublic || pathname === "/") {
    return NextResponse.next()
  }

  let supabaseResponse = NextResponse.next({ request })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value)
            supabaseResponse.cookies.set(name, value, options)
          })
        },
      },
    },
  )

  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return NextResponse.redirect(new URL("/login", request.url))
  }

  const role = user.user_metadata?.role as string | undefined

  if (pathname.startsWith("/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/login/admin", request.url))
  }

  if (pathname.startsWith("/employee") && role !== "employee") {
    return NextResponse.redirect(new URL("/login/staff", request.url))
  }

  if (pathname.startsWith("/staff") && role !== "employee") {
    return NextResponse.redirect(new URL("/login/staff", request.url))
  }

  if (pathname.startsWith("/b2b") && role !== "b2b") {
    return NextResponse.redirect(new URL("/login/b2b", request.url))
  }

  if (pathname.startsWith("/user") && role !== "customer") {
    return NextResponse.redirect(new URL("/login/user", request.url))
  }

  return supabaseResponse
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
}
