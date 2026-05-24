import Link from "next/link"
import { PatientOnboardingForm } from "@/components/patient-onboarding-form"

type OnboardingSearchParams = {
  token?: string
  phone?: string
}

export default async function PatientOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<OnboardingSearchParams>
}) {
  const params = await searchParams
  const token = params.token ?? ""
  const phone = params.phone ?? ""

  if (!token || !phone) {
    return (
      <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-md text-center">
          <p className="text-muted-foreground">
            Invalid onboarding link. Please{" "}
            <Link href="/login/patient" className="underline underline-offset-2">
              login again
            </Link>
            .
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-svh flex-col items-center justify-center p-6 md:p-10 bg-muted/30">
      <div className="w-full max-w-lg">
        <PatientOnboardingForm onboardingToken={token} phone={phone} />
      </div>
    </div>
  )
}
