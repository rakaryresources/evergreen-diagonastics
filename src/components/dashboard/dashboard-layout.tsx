"use client"

import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "./app-sidebar"

export function DashboardLayout({
  user,
  defaultSidebarOpen,
  children,
}: {
  user: {
    name: string | null
    email: string | null
    role: string | null
  }
  defaultSidebarOpen?: boolean
  children: React.ReactNode
}) {
  return (
    <SidebarProvider defaultOpen={defaultSidebarOpen ?? true}>
      <AppSidebar user={user} />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger />
        </header>
        <div className="p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
