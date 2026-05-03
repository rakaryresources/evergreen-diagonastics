import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StaffAdminLogin } from "./staff-admin-login"
import { OtpLogin } from "./otp-login"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string; audience?: string }>
}) {
  const params = await searchParams
  const role = params.role === "admin" ? "admin" : params.role === "staff" ? "staff" : null
  const audience = params.audience === "patient" || params.audience === "b2b" ? params.audience : null

  if (audience) {
    return (
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Patient Login</CardTitle>
            <CardDescription>Login with OTP sent to your phone.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <OtpLogin defaultAudience={audience} />
            <p className="text-center text-sm text-muted-foreground">
              Staff or admin?{" "}
              <Link href="/login?role=staff" className="underline underline-offset-2 hover:text-foreground">
                Sign in with email
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (role === "admin") {
    return (
      <div className="w-full max-w-md">
        <Card>
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>Sign in with your admin credentials.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <StaffAdminLogin role="admin" />
            <p className="text-center text-sm text-muted-foreground">
              <Link href="/login?role=staff" className="underline underline-offset-2 hover:text-foreground">
                Sign in as staff
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Staff Login</CardTitle>
          <CardDescription>Sign in with your staff credentials.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <StaffAdminLogin role="staff" />
          <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
            <p>
              New staff member?{" "}
              <Link href="/signup/staff" className="underline underline-offset-2 hover:text-foreground">
                Create an account
              </Link>
            </p>
            <p>
              <Link href="/login?role=admin" className="underline underline-offset-2 hover:text-foreground">
                Admin login
              </Link>
              {" / "}
              <Link href="/login?audience=patient" className="underline underline-offset-2 hover:text-foreground">
                Patient login
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
