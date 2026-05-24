import { BusinessList } from "@/components/business/business-list"

export default function AdminBusinessPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Business Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View and manage business accounts and billing details.
        </p>
      </div>
      <BusinessList basePath="/api/admin/business" addPath="/admin/business/new" />
    </div>
  )
}