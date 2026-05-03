import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { StaffSignupForm } from "./staff-signup-form"

export default function StaffSignupPage() {
  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Staff Registration</CardTitle>
          <CardDescription>
            Create your staff account. An administrator must approve your account
            before you can sign in.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <StaffSignupForm />
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline underline-offset-2 hover:text-foreground">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
