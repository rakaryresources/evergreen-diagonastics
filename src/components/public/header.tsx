"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown, Activity, ChevronRight, Lock } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loginDropdownOpen, setLoginDropdownOpen] = useState(false)

  const loginLinks = [
    { name: "Patient Login", href: "/login/patient", desc: "Access patient dashboard" },
    { name: "Employee Login", href: "/login/employee", desc: "Staff portal access" },
    { name: "Business Login", href: "/login/business", desc: "Corporate client portal" },
    { name: "Admin Login", href: "/login/admin", desc: "Administrative controls" },
  ]

  return (
    <header className="w-full bg-white">
      {/* Container aligned with the Hero section */}
      <div className="mx-auto px-4 md:px-6">
        <div className="grid grid-cols-[1fr_auto_1fr] h-14 items-center">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl tracking-tight text-neutral-900">
                Evergreen
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 justify-center">
              <div className="relative group">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer">
                  Products
                  <ChevronDown className="size-3 text-neutral-400 group-hover:text-neutral-600 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                {/* Dropdown Menu */}
                <div className="absolute top-full left-0 mt-1 w-64 origin-top-left rounded-xl border border-neutral-100 bg-white p-2 ring-1 ring-neutral-900/5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto scale-95 group-hover:scale-100 transition-all duration-200 z-50">
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">Diagnostic Suite</span>
                    <span className="text-xs text-neutral-500 font-medium">Comprehensive health reporting tools</span>
                  </Link>
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">Lab Integration</span>
                    <span className="text-xs text-neutral-500 font-medium">Direct synchronizations with hardware</span>
                  </Link>
                </div>
              </div>

              <div className="relative group">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer">
                  Solutions
                  <ChevronDown className="size-3 text-neutral-400 group-hover:text-neutral-600 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-64 origin-top-left rounded-xl border border-neutral-100 bg-white p-2 ring-1 ring-neutral-900/5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto scale-95 group-hover:scale-100 transition-all duration-200 z-50">
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">For Clinics</span>
                    <span className="text-xs text-neutral-500 font-medium">Streamlining workflow & patient records</span>
                  </Link>
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">For Enterprises</span>
                    <span className="text-xs text-neutral-500 font-medium">Scalable reporting and analytics</span>
                  </Link>
                </div>
              </div>

              <Link href="#" className="rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors">
                Pricing
              </Link>

              <div className="relative group">
                <button className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer">
                  Resources
                  <ChevronDown className="size-3 text-neutral-400 group-hover:text-neutral-600 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                <div className="absolute top-full left-0 mt-1 w-64 origin-top-left rounded-xl border border-neutral-100 bg-white p-2 ring-1 ring-neutral-900/5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto scale-95 group-hover:scale-100 transition-all duration-200 z-50">
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">Documentation</span>
                    <span className="text-xs text-neutral-500 font-medium">APIs & implementation guides</span>
                  </Link>
                  <Link href="#" className="flex flex-col gap-0.5 rounded-lg p-2.5 hover:bg-neutral-50">
                    <span className="text-sm font-semibold text-neutral-900">Help Center</span>
                    <span className="text-xs text-neutral-500 font-medium">24/7 technical and general support</span>
                  </Link>
                </div>
              </div>
            </nav>

          {/* Right side: Desktop CTAs + Mobile toggle */}
          <div className="flex items-center justify-end gap-6">
            <div className="hidden md:flex items-center gap-6">
              {/* Login Dropdown Toggle */}
              <div className="relative">
                <button
                  onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                  onBlur={() => setTimeout(() => setLoginDropdownOpen(false), 200)}
                  className="flex items-center gap-1 text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors py-2 cursor-pointer"
                >
                  Login
                  <ChevronDown className={cn("size-3 text-neutral-400 transition-transform duration-200", loginDropdownOpen && "rotate-180")} />
                </button>

                {/* Custom Logins Popover Dropdown */}
                {loginDropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-neutral-100 bg-white p-2.5 ring-1 ring-neutral-900/5 animate-in fade-in-50 slide-in-from-top-3 duration-200 z-50">
                    <div className="px-3 py-1.5 mb-1.5 border-b border-neutral-100">
                      <span className="text-xs font-bold text-neutral-400 tracking-wider uppercase flex items-center gap-1">
                        <Lock className="size-3" /> Select Portal
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      {loginLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="group flex items-center justify-between rounded-lg p-2.5 hover:bg-emerald-50/50 transition-colors"
                        >
                          <div>
                            <div className="text-sm font-semibold text-neutral-900 group-hover:text-emerald-950">
                              {link.name}
                            </div>
                            <div className="text-xs text-neutral-500 mt-0.5 font-medium">
                              {link.desc}
                            </div>
                          </div>
                          <ChevronRight className="size-4 text-neutral-400 group-hover:text-emerald-600 transition-all translate-x-0 group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="#"
                className="inline-flex items-center justify-center rounded-lg bg-[#E2F7EB] hover:bg-[#d5f4e1] text-[#0A3A2E] font-bold text-sm px-5 py-2.5 transition-all active:scale-98"
              >
                See a demo
              </Link>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:bg-neutral-50 active:scale-95 md:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-100 bg-white px-4 py-6 md:hidden animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col gap-4">
            <div>
              <div className="text-xs font-bold text-neutral-400 tracking-wider uppercase mb-2">Navigation</div>
              <div className="flex flex-col gap-2.5 pl-2">
                <Link href="#" className="text-sm font-medium text-neutral-500 hover:text-neutral-900">Products</Link>
                <Link href="#" className="text-sm font-medium text-neutral-500 hover:text-neutral-900">Solutions</Link>
                <Link href="#" className="text-sm font-medium text-neutral-500 hover:text-neutral-900">Pricing</Link>
                <Link href="#" className="text-sm font-medium text-neutral-500 hover:text-neutral-900">Resources</Link>
              </div>
            </div>

            <hr className="border-neutral-100 my-2" />

            <div>
              <div className="text-xs font-bold text-neutral-400 tracking-wider uppercase mb-2">Access Portals</div>
              <div className="grid grid-cols-2 gap-2 pl-2">
                {loginLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex flex-col rounded-xl border border-neutral-100 p-2.5 hover:bg-neutral-50 active:bg-neutral-100"
                  >
                    <span className="text-sm font-semibold text-neutral-900">{link.name}</span>
                    <span className="text-xs text-neutral-500 mt-0.5 font-medium">{link.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="#"
                className="flex h-11 items-center justify-center rounded-lg bg-[#E2F7EB] hover:bg-[#d5f4e1] text-[#0A3A2E] font-bold text-sm transition-all"
              >
                See a demo
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
