"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { signOut } from "@/lib/auth/client"
import {
  LayoutDashboard,
  Users,
  UserCheck,
  CreditCard,
  BarChart3,
  Stethoscope,
  FlaskConical,
  Package,
  ClipboardList,
  FileText,
  Receipt,
  CalendarCheck,
  LogOut,
  ChevronsUpDown,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"

type NavItem = {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children?: { title: string; href: string }[]
}

type SidebarUser = {
  name: string | null
  email: string | null
  role: string | null
}

const adminNav: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { title: "Staff", href: "/admin/staff", icon: UserCheck },
  { title: "Users", href: "/admin/users", icon: Users },
  { title: "Billing", href: "/admin/billing", icon: CreditCard },
  { title: "Reports", href: "/admin/reports", icon: BarChart3 },
]

const staffNav: NavItem[] = [
  { title: "Dashboard", href: "/staff", icon: LayoutDashboard },
  { title: "Patients", href: "/staff/patients", icon: Stethoscope },
  { title: "Tests", href: "/staff/tests", icon: FlaskConical },
  { title: "Billing", href: "/staff/billing", icon: CreditCard },
]

const b2bNav: NavItem[] = [
  { title: "Dashboard", href: "/b2b", icon: LayoutDashboard },
  { title: "Orders", href: "/b2b/orders", icon: Package },
  { title: "Reports", href: "/b2b/reports", icon: ClipboardList },
  { title: "Billing", href: "/b2b/billing", icon: CreditCard },
]

const userNav: NavItem[] = [
  { title: "Dashboard", href: "/user", icon: LayoutDashboard },
  { title: "Bookings", href: "/user/bookings", icon: CalendarCheck },
  { title: "Reports", href: "/user/reports", icon: FileText },
  { title: "Invoices", href: "/user/invoices", icon: Receipt },
]

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  staff: "Staff",
  b2b: "Business Partner",
  user: "Patient",
}

function getDisplayName(user: SidebarUser) {
  return user.name || user.email?.split("@")[0] || "Profile"
}

function getInitials(user: SidebarUser) {
  const displayName = getDisplayName(user)
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase()

  return initials || "U"
}

function NavMenu({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      {items.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              render={<Link href={item.href} />}
              isActive={isActive}
              tooltip={item.title}
            >
              <item.icon />
              <span>{item.title}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

export function AppSidebar({ user }: { user: SidebarUser }) {
  const router = useRouter()
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const userRole = user.role

  async function handleSignOut() {
    setProfileMenuOpen(false)
    await signOut()
    router.push("/login")
  }

  const navItems = (() => {
    switch (userRole) {
      case "admin":
        return adminNav
      case "staff":
        return staffNav
      case "b2b":
        return b2bNav
      case "user":
        return userNav
      default:
        return []
    }
  })()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 pt-3 pb-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <Stethoscope className="size-4" />
          </div>
          <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold">Evergreen</span>
            <span className="text-xs text-sidebar-foreground/60">
              {userRole ? roleLabels[userRole] ?? userRole : "Dashboard"}
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <NavMenu items={navItems} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu open={profileMenuOpen} onOpenChange={setProfileMenuOpen}>
              <DropdownMenuTrigger>
                <SidebarMenuButton size="lg" tooltip={getDisplayName(user)}>
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent text-xs font-medium text-sidebar-accent-foreground">
                    {getInitials(user)}
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-medium">{getDisplayName(user)}</span>
                    <span className="truncate text-xs text-sidebar-foreground/60">
                      {user.email ?? (userRole ? roleLabels[userRole] ?? userRole : "Account")}
                    </span>
                  </div>
                  <ChevronsUpDown className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuLabel>{getDisplayName(user)}</DropdownMenuLabel>
                <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                  {user.email ?? (userRole ? roleLabels[userRole] ?? userRole : "Account")}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleSignOut}>
                  <LogOut />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
