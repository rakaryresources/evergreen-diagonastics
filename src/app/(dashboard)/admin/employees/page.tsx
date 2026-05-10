import { Suspense } from "react"
import { EmployeeList } from "@/components/employees/employee-list"

export default function EmployeesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Employee Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Add, activate, or suspend employee accounts.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading employees...</div>}>
        <EmployeeList />
      </Suspense>
    </div>
  )
}
