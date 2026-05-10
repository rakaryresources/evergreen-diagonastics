"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "./app-sidebar"
import { DashboardNavbar } from "./dashboard-navbar"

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
        <DashboardNavbar user={user} />
        <div className="p-6">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}
