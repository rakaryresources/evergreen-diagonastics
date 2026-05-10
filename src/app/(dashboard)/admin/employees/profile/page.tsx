import { Suspense } from "react"
import { EmployeeProfileGrid } from "@/components/employees/employee-profile-grid"

export default function EmployeesProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Employee Profiles</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse employee profiles in a card layout.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading profiles...</div>}>
        <EmployeeProfileGrid />
      </Suspense>
    </div>
  )
}
