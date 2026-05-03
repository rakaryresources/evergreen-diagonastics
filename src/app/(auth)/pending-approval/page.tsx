import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default async function PendingApprovalPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>
}) {
  const params = await searchParams

  return (
    <div className="w-full max-w-md text-center">
      <Card>
        <CardHeader>
          <CardTitle>
            {params.status === "rejected"
              ? "Registration Rejected"
              : "Awaiting Approval"}
          </CardTitle>
          <CardDescription>
            {params.status === "rejected"
              ? "Your staff registration has been rejected by an administrator. Please contact your admin for more information."
              : "Your staff account is pending approval from an administrator. You will be able to sign in once your account is approved."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            <Link href="/login" className="underline underline-offset-2 hover:text-foreground">
              Back to sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
