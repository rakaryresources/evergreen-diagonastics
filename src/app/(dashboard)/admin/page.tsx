import { DashboardStats } from "@/components/dashboard/dashboard-stats"

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Overview of the diagnostic center operations.
        </p>
      </div>
      <DashboardStats />
    </div>
  )
}
