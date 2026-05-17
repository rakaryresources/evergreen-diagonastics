"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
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
  UserCircle,
  ChevronDown,
  List,
  Contact,
  Heart,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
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
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible"

type NavItem = {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children?: { title: string; href: string; icon: React.ComponentType<{ className?: string }> }[]
}

type SidebarUser = {
  name: string | null
  email: string | null
  role: string | null
}

const adminNav: NavItem[] = [
  { title: "Dashboard", href: "/admin", icon: LayoutDashboard },
  {
    title: "Employees",
    href: "/admin/employees",
    icon: UserCheck,
    children: [
      { title: "List", href: "/admin/employees", icon: List },
      { title: "Profile", href: "/admin/employees/profile", icon: Contact },
    ],
  },
  {
    title: "Users",
    href: "/admin/users",
    icon: Users,
    children: [
      { title: "List", href: "/admin/users", icon: List },
      { title: "Profile", href: "/admin/users/profile", icon: Contact },
      { title: "Families", href: "/admin/users/families", icon: Heart },
    ],
  },
  { title: "Billing", href: "/admin/billing", icon: CreditCard },
  { title: "Reports", href: "/admin/reports", icon: BarChart3 },
]

const employeeNav: NavItem[] = [
  { title: "Dashboard", href: "/employee", icon: LayoutDashboard },
  { title: "Patients", href: "/employee/patients", icon: Stethoscope },
  { title: "Tests", href: "/employee/tests", icon: FlaskConical },
  { title: "Billing", href: "/employee/billing", icon: CreditCard },
  { title: "My Profile", href: "/employee/profile", icon: UserCircle },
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
  super_admin: "Super Admin",
  admin: "Administrator",
  employee: "Employee",
  b2b: "Business Partner",
  customer: "Patient",
}

function NavMenu({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  // Initialize open state for collapsible groups based on current pathname
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const map: Record<string, boolean> = {}
    items.forEach((item) => {
      if (item.children) {
        map[item.href] = pathname === item.href || pathname.startsWith(item.href + "/")
      }
    })
    return map
  })

  // Auto-open collapsible groups when navigating to a child route
  React.useEffect(() => {
    setOpenMap((prev) => {
      const next = { ...prev }
      let changed = false
      items.forEach((item) => {
        if (item.children) {
          const shouldBeOpen = pathname === item.href || pathname.startsWith(item.href + "/")
          if (shouldBeOpen && !next[item.href]) {
            next[item.href] = true
            changed = true
          }
        }
      })
      return changed ? next : prev
    })
  }, [pathname, items])

  return (
    <SidebarMenu>
      {items.map((item) => {
        // Leaf items match exactly; parent items match their subtree
        const isActive = item.children
          ? pathname === item.href || pathname.startsWith(item.href + "/")
          : pathname === item.href

        if (item.children && item.children.length > 0) {
          return (
            <Collapsible
              key={item.href}
              open={openMap[item.href] ?? false}
              onOpenChange={(open) =>
                setOpenMap((prev) => ({ ...prev, [item.href]: open }))
              }
              className="group/collapsible"
            >
              <SidebarMenuItem>
                <CollapsibleTrigger
                  render={
                    <SidebarMenuButton isActive={isActive} tooltip={item.title}>
                      <item.icon />
                      <span>{item.title}</span>
                      <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                    </SidebarMenuButton>
                  }
                />
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {item.children.map((child) => {
                      const childActive = pathname === child.href
                      return (
                        <SidebarMenuSubItem key={child.href}>
                          <SidebarMenuSubButton
                            render={<Link href={child.href} />}
                            isActive={childActive}
                          >
                            <child.icon />
                            <span>{child.title}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    })}
                  </SidebarMenuSub>
                </CollapsibleContent>
              </SidebarMenuItem>
            </Collapsible>
          )
        }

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
  const userRole = user.role

  const navItems = (() => {
    switch (userRole) {
      case "super_admin":
      case "admin":
        return adminNav
      case "employee":
        return employeeNav
      case "b2b":
        return b2bNav
      case "customer":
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
              {userRole ? (roleLabels[userRole] ?? userRole) : "Dashboard"}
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
    </Sidebar>
  )
}
