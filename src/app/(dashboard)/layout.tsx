import { headers, cookies } from "next/headers"
import { auth } from "@/lib/auth/server"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"

export default async function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  const cookieStore = await cookies()
  const sidebarState = cookieStore.get("sidebar_state")?.value
  const defaultSidebarOpen = sidebarState !== "false"

  const userRole = session?.user?.role ?? null

  return (
    <DashboardLayout
      defaultSidebarOpen={defaultSidebarOpen}
      user={{
        name: session?.user?.name ?? null,
        email: session?.user?.email ?? null,
        role: userRole,
      }}
    >
      {children}
    </DashboardLayout>
  )
}
