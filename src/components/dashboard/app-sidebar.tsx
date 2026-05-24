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
  Building2,
} from "@/components/ui/icons"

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
    title: "Patients",
    href: "/admin/patients",
    icon: Users,
    children: [
      { title: "List", href: "/admin/patients", icon: List },
      { title: "Profile", href: "/admin/patients/profile", icon: Contact },
      { title: "Families", href: "/admin/patients/families", icon: Heart },
    ],
  },
  {
    title: "Businesses",
    href: "/admin/business",
    icon: Building2,
    children: [
      { title: "List", href: "/admin/business", icon: List },
    ],
  },
  { title: "Billing", href: "/admin/billing", icon: CreditCard },
  { title: "Reports", href: "/admin/reports", icon: BarChart3 },
]

const employeeNav: NavItem[] = [
  { title: "Dashboard", href: "/employee", icon: LayoutDashboard },
  { title: "Patients", href: "/employee/patients", icon: Stethoscope },
  { title: "Businesses", href: "/employee/business", icon: Building2 },
  { title: "Tests", href: "/employee/tests", icon: FlaskConical },
  { title: "Billing", href: "/employee/billing", icon: CreditCard },
  { title: "My Profile", href: "/employee/profile", icon: UserCircle },
]

const businessNav: NavItem[] = [
  { title: "Dashboard", href: "/business", icon: LayoutDashboard },
  { title: "Orders", href: "/business/orders", icon: Package },
  { title: "Reports", href: "/business/reports", icon: ClipboardList },
  { title: "Billing", href: "/business/billing", icon: CreditCard },
]

const patientNav: NavItem[] = [
  { title: "Dashboard", href: "/patient", icon: LayoutDashboard },
  { title: "Bookings", href: "/patient/bookings", icon: CalendarCheck },
  { title: "Reports", href: "/patient/reports", icon: FileText },
  { title: "Invoices", href: "/patient/invoices", icon: Receipt },
]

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
      case "business":
        return businessNav
      case "patient":
        return patientNav
      default:
        return []
    }
  })()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center justify-between px-3 pt-3 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <img src="/logo.webp" alt="Evergreen" className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold tracking-tight group-data-[collapsible=icon]:hidden">
              Evergreen
            </span>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <NavMenu items={navItems} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
