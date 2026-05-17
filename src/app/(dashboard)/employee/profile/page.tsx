"use client"

import { useEffect, useState } from "react"
import { EmployeeDetailView } from "@/components/employees/employee-detail-view"
import type { EmployeeFull } from "@/lib/types/types"

export default function EmployeeProfilePage() {
  const [employee, setEmployee] = useState<EmployeeFull | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/employee/me")
        if (!res.ok) {
          const data = await res.json().catch(() => null)
          throw new Error(data?.error ?? "Failed to load profile")
        }
        const data = await res.json()
        setEmployee(data.employee)
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) {
    return <div className="text-sm text-muted-foreground py-8 text-center">Loading...</div>
  }

  if (error || !employee) {
    return (
      <div className="text-sm text-muted-foreground py-8 text-center">
        {error ?? "Profile not found"}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {employee.firstName} {employee.middleName ? `${employee.middleName} ` : ""}{employee.lastName}
        </p>
      </div>
      <EmployeeDetailView employee={employee} mode="employee" />
    </div>
  )
}
