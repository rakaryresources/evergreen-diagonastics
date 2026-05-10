import { headers, cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"

export default async function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = await cookies()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll() {},
      },
    },
  )

  const { data: { user } } = await supabase.auth.getUser()

  const sidebarState = cookieStore.get("sidebar_state")?.value
  const defaultSidebarOpen = sidebarState !== "false"

  const role = (user?.user_metadata?.role as string) ?? null

  return (
    <DashboardLayout
      defaultSidebarOpen={defaultSidebarOpen}
      user={{
        name: user?.user_metadata?.name as string ?? null,
        email: user?.email ?? null,
        role,
      }}
    >
      {children}
    </DashboardLayout>
  )
}
