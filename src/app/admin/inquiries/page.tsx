import { prisma } from "@/lib/db"
import { InquiriesDataTable } from "@/components/admin/inquiries-data-table"
import { type InquiryRow } from "@/components/admin/inquiries-columns"

export const metadata = {
  title: "Inquiries | Evergreen Diagnostic & Polyclinic Admin",
}

export default async function InquiriesPage() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  })

  const data: InquiryRow[] = inquiries.map((i) => ({
    id: i.id,
    fullName: i.fullName,
    phone: i.phone,
    email: i.email,
    membershipId: i.membershipId,
    serviceInterest: i.serviceInterest,
    preferredChannel: i.preferredChannel,
    preferredDate: i.preferredDate,
    message: i.message,
    status: i.status,
    createdAt: i.createdAt,
    updatedAt: i.updatedAt,
  }))

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Inquiries</h1>
          <p className="text-sm text-muted-foreground">
            {data.length} inquir{data.length !== 1 ? "ies" : "y"} submitted through
            the public site.
          </p>
        </div>
        <a
          href="/api/inquiries/export"
          download
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Download all ({data.length})
        </a>
      </div>
      <InquiriesDataTable data={data} />
    </div>
  )
}
