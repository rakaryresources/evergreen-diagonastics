import { Suspense } from "react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { OtpLogin } from "../login/otp-login"

type VerifyOtpSearchParams = {
  audience?: string
  phone?: string
}

function getAudience(audience?: string) {
  return audience === "b2b" ? "b2b" : "patient"
}

export default async function VerifyOtpPage({
  searchParams,
}: {
  searchParams: Promise<VerifyOtpSearchParams>
}) {
  const params = await searchParams

  return (
    <div className="w-full max-w-md">
      <Card>
        <CardHeader>
          <CardTitle>Verify OTP</CardTitle>
          <CardDescription>
            Confirm your phone number to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Suspense>
            <OtpLogin
              defaultAudience={getAudience(params.audience)}
              initialPhone={params.phone ?? ""}
              initialStep={params.phone ? "otp" : "phone"}
            />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}
