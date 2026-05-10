import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { UserSignup } from "../user-signup"

export default function UserSignupPage() {
  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Patient Signup</CardTitle>
          <CardDescription>
            Register as a patient using your phone number.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <UserSignup />
          <p className="text-center text-sm text-muted-foreground">
            Registering a business?{" "}
            <Link href="/signup/b2b" className="underline underline-offset-2 hover:text-foreground">
              Business signup
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            Already have access?{" "}
            <Link href="/login/user" className="underline underline-offset-4">
              Login
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
