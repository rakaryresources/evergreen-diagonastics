import { Suspense } from "react"
import { UserList } from "@/components/users/user-list"

export default function UsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">User Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Add, activate, or suspend user accounts.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading users...</div>}>
        <UserList />
      </Suspense>
    </div>
  )
}
