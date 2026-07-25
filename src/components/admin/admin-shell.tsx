"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { signOut } from "@/lib/auth-client"

export type Crumb = {
  label: string
  href?: string
}

const ROUTE_LABELS: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/inquiries": "Inquiries",
  "/admin/contacts": "Contacts",
  "/admin/clinics": "Clinics",
  "/admin/tests": "Diagnostics",
  "/admin/doctors": "Doctors",
  "/admin/medicine": "Medicine",
}

export function AdminShell({
  user,
  crumbs,
  children,
}: {
  user: { name?: string | null; email?: string | null }
  crumbs?: Crumb[]
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const sidebarUser = {
    name: user.name || "Admin",
    email: user.email || "admin@evergreenhealthandlifestyle.com",
    avatar: "",
  }

  const resolvedCrumbs =
    crumbs ??
    (ROUTE_LABELS[pathname]
      ? [{ label: ROUTE_LABELS[pathname] }]
      : pathname
          .split("/")
          .filter(Boolean)
          .slice(1)
          .map((segment) => ({
            label: segment.charAt(0).toUpperCase() + segment.slice(1),
          })))

  return (
    <SidebarProvider>
      <AppSidebar user={sidebarUser} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-vertical:h-4 data-vertical:self-auto"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">Evergreen Diagnostic & Polyclinic</BreadcrumbLink>
              </BreadcrumbItem>
              {resolvedCrumbs.map((crumb, i) => (
                <React.Fragment key={i}>
                  <BreadcrumbSeparator className="hidden md:block" />
                  <BreadcrumbItem>
                    {crumb.href ? (
                      <BreadcrumbLink href={crumb.href}>
                        {crumb.label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          <form
            action={async () => {
              await signOut()
              window.location.href = "/login"
            }}
            className="ml-auto"
          >
            <button
              type="submit"
              className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm font-medium hover:bg-muted"
            >
              Sign out
            </button>
          </form>
        </header>

        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
