"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar"
import {
  LayoutDashboardIcon,
  StethoscopeIcon,
  FlaskConicalIcon,
  ClipboardListIcon,
  GalleryVerticalEndIcon,
  DownloadIcon,
  MailIcon,
  TagIcon,
  HospitalIcon,
  PillIcon,
} from "lucide-react"

const NAV_ITEMS = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboardIcon },
  { title: "Inquiries", url: "/admin/inquiries", icon: ClipboardListIcon },
  { title: "Contacts", url: "/admin/contacts", icon: MailIcon },
  { title: "Clinics", url: "/admin/clinics", icon: HospitalIcon },
  { title: "Diagnostics", url: "/admin/tests", icon: FlaskConicalIcon },
  { title: "Doctors", url: "/admin/doctors", icon: StethoscopeIcon },
  { title: "Medicine", url: "/admin/medicine", icon: PillIcon },
]

const EXTERNAL_ITEMS = [
  {
    name: "Download all inquiries",
    url: "/api/inquiries/export",
    icon: DownloadIcon,
  },
]

export function AppSidebar({
  user,
  ...props
}: {
  user: { name: string; email: string; avatar: string }
} & React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Evergreen Diagnostic & Polyclinic">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                <GalleryVerticalEndIcon />
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Evergreen Diagnostic & Polyclinic</span>
                <span className="truncate text-xs text-muted-foreground">
                  Admin panel
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {NAV_ITEMS.map((item) => {
              const active =
                item.url === "/admin"
                  ? pathname === "/admin"
                  : pathname.startsWith(item.url)
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    render={<Link href={item.url} />}
                    tooltip={item.title}
                    isActive={active}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Exports</SidebarGroupLabel>
          <SidebarMenu>
            {EXTERNAL_ITEMS.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton render={<a href={item.url} />}>
                  <item.icon />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

export function NavProjects({
  projects,
}: {
  projects: { name: string; url: string; icon: React.ReactNode }[]
}) {
  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>Exports</SidebarGroupLabel>
      <SidebarMenu>
        {projects.map((item) => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton render={<a href={item.url} />}>
              {item.icon}
              <span>{item.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}