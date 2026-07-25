"use client"

import { useState } from "react"
import Link from "next/link"
import { FlaskConical, Menu, Phone, ShoppingCart, Stethoscope, X, Clinic, MedicineIcon } from "@/components/ui/icons"
import { useCart } from "@/hooks/use-cart"

const navLinks = [
  {
    name: "Clinics",
    href: "/clinics",
    description: "Imaging, scans & procedures",
    Icon: Clinic,
    color: "text-sky-600",
    hoverBg: "hover:bg-sky-50",
    hoverText: "hover:text-sky-700",
  },
  {
    name: "Diagnostics",
    href: "/tests",
    description: "Lab tests & home collection",
    Icon: FlaskConical,
    color: "text-orange-500",
    hoverBg: "hover:bg-orange-50",
    hoverText: "hover:text-orange-600",
  },
  {
    name: "Doctors",
    href: "/doctors",
    description: "Specialists & consultation MRP",
    Icon: Stethoscope,
    color: "text-pink-500",
    hoverBg: "hover:bg-pink-50",
    hoverText: "hover:text-pink-600",
  },
  {
    name: "Medicine",
    href: "/medicine",
    description: "Pharmacy & prescription support",
    Icon: MedicineIcon,
    color: "text-green-500",
    hoverBg: "hover:bg-green-50",
    hoverText: "hover:text-green-600",
  },
  {
    name: "Contact",
    href: "/contact",
    description: "Get in touch with us",
    Icon: Phone,
    color: "text-[#0078a3]",
    hoverBg: "hover:bg-[#edf3f6]",
    hoverText: "hover:text-neutral-950",
  },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { count, hydrated } = useCart()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e2ecf0]/80 bg-white/90 backdrop-blur-md soft-header">
      <div className="mx-auto px-4 md:px-6">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex items-center">
            <Link
              href="/"
              className="inline-flex items-center rounded-lg text-base md:text-lg font-semibold tracking-tight text-neutral-900 transition-colors hover:text-[#0078a3]"
            >
              Evergreen Diagnostic & Polyclinic
            </Link>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navLinks.map(({ name, href, Icon, color, hoverBg, hoverText }) => (
              <Link
                key={href}
                href={href}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium text-neutral-500 transition-colors ${hoverBg} ${hoverText} active:scale-[0.98]`}
              >
                <Icon size={16} className={color} aria-hidden="true" />
                {name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center justify-end gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <Link
                href="/cart"
                className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-[#edf3f6] hover:text-[#0078a3] active:scale-[0.98]"
                aria-label="Cart"
              >
                <ShoppingCart size={16} aria-hidden="true" />
                {hydrated && count > 0 ? (
                  <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e5a93b] px-1 text-[10px] font-bold text-[#3a2c0e] ring-2 ring-white">
                    {count}
                  </span>
                ) : null}
              </Link>
              <Link
                href="/doctors"
                className="inline-flex h-9 items-center justify-center rounded-lg bg-[#e0f2fe] px-4 text-sm font-semibold text-[#005c73] transition-colors hover:bg-[#bae6fd] active:scale-[0.98]"
              >
                Book consultation
              </Link>
            </div>

            <Link
              href="/cart"
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-[#edf3f6] hover:text-[#0078a3] active:scale-[0.98] md:hidden"
              aria-label="Cart"
            >
              <ShoppingCart size={16} aria-hidden="true" />
              {hydrated && count > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e5a93b] px-1 text-[10px] font-bold text-[#3a2c0e] ring-2 ring-white">
                  {count}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="flex size-9 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-[#edf3f6] active:scale-[0.97] md:hidden"
            >
              {mobileMenuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-[#e2ecf0] bg-white px-4 py-5 md:hidden animate-in fade-in-0 slide-in-from-top-2 duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:animate-none">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {navLinks.map(({ name, href, description, Icon, color }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-lg border border-[#e2ecf0] bg-[#f4f8fa] p-3 transition-colors hover:bg-[#edf3f6] active:bg-[#e2ecf0]"
              >
                <span className={`flex size-9 shrink-0 items-center justify-center rounded-lg bg-white ring-1 ring-[#e2ecf0] ${color}`}>
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm font-semibold text-neutral-950">{name}</span>
                  <span className="truncate text-xs text-neutral-500">{description}</span>
                </span>
              </Link>
            ))}

            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-[#e2ecf0] bg-[#f4f8fa] p-3 transition-colors hover:bg-[#edf3f6] active:bg-[#e2ecf0]"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0078a3] ring-1 ring-[#e2ecf0]">
                <ShoppingCart size={18} aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="text-sm font-semibold text-neutral-950">Cart</span>
                <span className="truncate text-xs text-neutral-500">{count} test{count !== 1 ? "s" : ""} in cart</span>
              </span>
            </Link>

            <div className="mt-3">
              <Link
                href="/doctors"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-10 items-center justify-center rounded-lg bg-[#e0f2fe] text-sm font-semibold text-[#005c73] transition-colors hover:bg-[#bae6fd] active:bg-[#7dd3fc]"
              >
                Book consultation
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
