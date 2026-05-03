import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FieldSeparator } from "@/components/ui/field"
import { B2BSignup } from "./b2b-signup"
import { UserSignup } from "./user-signup"

export default function SignupPage() {
  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
          <CardDescription>
            Register as a patient or continue B2B onboarding with OTP.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <UserSignup />
          <FieldSeparator>or</FieldSeparator>
          <B2BSignup />
          <p className="text-center text-sm text-muted-foreground">
            Staff member?{" "}
            <Link href="/signup/staff" className="underline underline-offset-2 hover:text-foreground">
              Register here
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Already have access?{" "}
            <Link href="/login" className="underline underline-offset-4">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
