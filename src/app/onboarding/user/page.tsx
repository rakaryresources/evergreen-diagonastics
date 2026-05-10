import Link from "next/link"
import { UserOnboardingForm } from "@/components/user-onboarding-form"

type OnboardingSearchParams = {
  token?: string
  phone?: string
}

export default async function UserOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<OnboardingSearchParams>
}) {
  const params = await searchParams
  const token = params.token ?? ""
  const phone = params.phone ?? ""

  if (!token || !phone) {
    return (
      <div className="w-full max-w-md text-center">
        <p className="text-muted-foreground">
          Invalid onboarding link. Please{" "}
          <Link href="/login/user" className="underline underline-offset-2">
            login again
          </Link>
          .
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md">
      <UserOnboardingForm onboardingToken={token} phone={phone} />
    </div>
  )
}
