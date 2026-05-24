import { BusinessList } from "@/components/business/business-list"

export default function EmployeeBusinessPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Businesses</h1>
        <p className="text-sm text-muted-foreground mt-1">
          View business accounts and their details.
        </p>
      </div>
      <BusinessList basePath="/api/employee/business" addPath="/employee/business/new" />
    </div>
  )
}