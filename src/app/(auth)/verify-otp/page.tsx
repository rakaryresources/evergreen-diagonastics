import { Suspense } from "react"

import { OtpLoginForm } from "@/components/otp-login-form"

type VerifyOtpSearchParams = {
  audience?: string
  phone?: string
  businessName?: string
}

function getAudience(audience?: string) {
  return audience === "business" ? "business" : "patient"
}

export default async function VerifyOtpPage({
  searchParams,
}: {
  searchParams: Promise<VerifyOtpSearchParams>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <Suspense>
          <OtpLoginForm
            audience={getAudience(params.audience)}
            initialPhone={params.phone ?? ""}
            initialStep={params.phone ? "otp" : "phone"}
            extraParams={
              params.businessName
                ? { businessName: params.businessName }
                : undefined
            }
          />
        </Suspense>
      </div>
    </div>
  )
}
