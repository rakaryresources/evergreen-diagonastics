"use client"

import { useEffect, useState } from "react"
import { LayoutDashboard, Users, UserCheck, CreditCard } from "@/components/ui/icons"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

function StatCard({
  title,
  icon: Icon,
  value,
  loading,
}: {
  title: string
  icon: React.ComponentType<{ className?: string }>
  value: string | number | null
  loading: boolean
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <Skeleton className="h-8 w-16" />
        ) : (
          <div className="text-2xl font-bold">{value ?? "--"}</div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardStats() {
  const [employeeCount, setEmployeeCount] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/employees?limit=1")
        if (res.ok) {
          const data = await res.json()
          setEmployeeCount(data.total ?? 0)
        }
      } catch {
        // silent fail
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Employees"
        icon={UserCheck}
        value={employeeCount}
        loading={loading}
      />
      <StatCard
        title="Total Users"
        icon={Users}
        value={null}
        loading={loading}
      />
      <StatCard
        title="Total Bills"
        icon={CreditCard}
        value={null}
        loading={loading}
      />
      <StatCard
        title="Overview"
        icon={LayoutDashboard}
        value={null}
        loading={loading}
      />
    </div>
  )
}
