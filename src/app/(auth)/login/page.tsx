import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"

export const metadata = {
  title: "Admin Login | Evergreen Diagnostic & Polyclinic",
}

export default async function LoginPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (session) {
    redirect("/admin")
  }

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#f4f8fa] px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <span className="inline-grid size-12 place-items-center rounded-2xl bg-[#0078a3] text-lg font-semibold text-[#f4f8fa]">
            E
          </span>
          <h1 className="mt-4 text-2xl font-semibold text-[#132a23]">Admin Login</h1>
          <p className="mt-2 text-sm text-[#5e726a]">Sign in to manage inquiries, doctors, and tests.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}