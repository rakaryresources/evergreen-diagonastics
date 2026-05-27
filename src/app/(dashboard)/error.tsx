"use client"

import { Button } from "@/components/ui/button"
import { RefreshCw } from "@/components/ui/icons"
import {
  SidebarProvider,
  SidebarInset,
  Sidebar,
  SidebarContent,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <SidebarProvider defaultOpen>
      <Sidebar>
        <SidebarHeader className="flex flex-col gap-4 p-4">
          <Skeleton className="h-6 w-32" />
        </SidebarHeader>
        <SidebarContent className="flex flex-col gap-3 px-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-full rounded-lg" />
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-6">
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border bg-card p-12 text-center">
            <h2 className="text-xl font-bold tracking-tight">Something went wrong</h2>
            <p className="text-sm text-muted-foreground max-w-md">
              An unexpected error occurred. Please try again.
            </p>
            <Button onClick={reset} size="sm">
              <RefreshCw data-icon="inline-start" />
              Try again
            </Button>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
