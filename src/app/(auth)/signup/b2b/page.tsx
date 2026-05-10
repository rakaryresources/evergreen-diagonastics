import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { B2BSignup } from "../b2b-signup"

export default function B2BSignupPage() {
  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Business Signup</CardTitle>
          <CardDescription>
            Register your business and verify with OTP.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <B2BSignup />
          <p className="text-center text-sm text-muted-foreground">
            Registering as a patient?{" "}
            <Link href="/signup/user" className="underline underline-offset-2 hover:text-foreground">
              Patient signup
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Already have access?{" "}
            <Link href="/login/b2b" className="underline underline-offset-4">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
