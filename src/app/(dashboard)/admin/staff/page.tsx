import { Suspense } from "react"
import { StaffManagement } from "./staff-management"

export default function StaffPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Staff Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Approve or reject staff registration requests.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading staff...</div>}>
        <StaffManagement />
      </Suspense>
    </div>
  )
}
