"use client"

import { BusinessEmployeeList } from "@/components/business-employees/business-employee-list"

export default function BusinessEmployeesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Employees</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your business employees here.
        </p>
      </div>

      <BusinessEmployeeList />
    </div>
  )
}
