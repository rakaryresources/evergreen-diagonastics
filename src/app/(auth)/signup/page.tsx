import Link from "next/link"
import { Stethoscope, Building2 } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SignupPage() {
  return (
    <div className="w-full max-w-md flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Patient</CardTitle>
          <CardDescription>
            Book diagnostic tests, view reports, and manage your health.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/signup/patient">
            <Button className="w-full">
              <Stethoscope />
              I&apos;m a Patient
            </Button>
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Business</CardTitle>
          <CardDescription>
            Corporate, insurance, hospitals, clinics, and labs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/signup/business">
            <Button className="w-full" variant="outline">
              <Building2 />
              I&apos;m a Business
            </Button>
          </Link>
        </CardContent>
      </Card>

      <p className="text-center text-sm text-muted-foreground">
        Already have access?{" "}
        <Link href="/login" className="underline underline-offset-4">
          Login
        </Link>
      </p>
    </div>
  )
}
