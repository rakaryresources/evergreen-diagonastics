import { NextRequest, NextResponse } from "next/server"
import { createServerClient } from "@supabase/ssr"

type LoginRole = "employee" | "admin"

function isAllowedRole(requestedRole: LoginRole, userRole: string | undefined) {
  if (requestedRole === "admin") {
    return userRole === "admin" || userRole === "super_admin"
  }

  return userRole === "employee"
}

function getRedirectTo(role: LoginRole) {
  return role === "admin" ? "/admin" : "/employee"
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)

  const email = typeof body?.email === "string" ? body.email.trim() : ""
  const password = typeof body?.password === "string" ? body.password : ""
  const role: LoginRole = body?.role === "admin" ? "admin" : "employee"

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required" },
      { status: 400 },
    )
  }

  const cookiesToSet: {
    name: string
    value: string
    options: Parameters<NextResponse["cookies"]["set"]>[2]
  }[] = []

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(items) {
          cookiesToSet.push(...items)
        },
      },
    },
  )

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error || !data.user || !data.session) {
    return NextResponse.json(
      { error: error?.message ?? "Login failed" },
      { status: 401 },
    )
  }

  const userRole = data.user.app_metadata?.role as string | undefined

  if (!isAllowedRole(role, userRole)) {
    return NextResponse.json(
      {
        error:
          role === "admin"
            ? "This account does not have admin access"
            : "This account does not have employee access",
      },
      { status: 403 },
    )
  }

  const response = NextResponse.json({
    redirectTo: getRedirectTo(role),
  })

  cookiesToSet.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options)
  })

  return response
}
