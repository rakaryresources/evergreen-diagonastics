import { cookies, headers } from "next/headers"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"

export default async function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const headersList = await headers()
  const cookieStore = await cookies()

  const email = headersList.get("x-auth-user-email")
  const role = headersList.get("x-auth-user-role")
  const name = headersList.get("x-auth-user-name")

  const sidebarState = cookieStore.get("sidebar_state")?.value
  const defaultSidebarOpen = sidebarState !== "false"

  return (
    <DashboardLayout
      defaultSidebarOpen={defaultSidebarOpen}
      user={{
        name: name ?? email?.split("@")[0] ?? null,
        email: email ?? null,
        role: role ?? null,
      }}
    >
      {children}
    </DashboardLayout>
  )
}