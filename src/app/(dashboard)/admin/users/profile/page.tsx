import { Suspense } from "react"
import { UserProfileGrid } from "@/components/users/user-profile-grid"

export default function UsersProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">User Profiles</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse user profiles in a card layout.
        </p>
      </div>
      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading profiles...</div>}>
        <UserProfileGrid />
      </Suspense>
    </div>
  )
}
