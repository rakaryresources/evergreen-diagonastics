"use client"

import React, { useState } from "react"
import Link from "next/link"
import { Menu, X } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f6f2ea]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-[#16362f] text-sm font-semibold text-[#f6f2ea] shadow-[0_16px_40px_rgba(22,54,47,0.22)]">
            E
          </span>
          <span>
            <span className="block text-xs uppercase tracking-[0.35em] text-[#517264]">
              Evergreen
            </span>
            <span className="block text-sm font-medium text-[#132a23]">
              Diagnostics & consultation
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#4a5b54] md:flex">
          <Link href="/#doctors" className="transition-colors hover:text-[#132a23]">
            Doctors
          </Link>
          <Link href="/#tests" className="transition-colors hover:text-[#132a23]">
            Tests
          </Link>
          <Link href="/#inquiry" className="transition-colors hover:text-[#132a23]">
            Book consultation
          </Link>
          <Link href="/admin" className="transition-colors hover:text-[#132a23]">
            Admin
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#inquiry"
            className="hidden rounded-full border border-[#16362f] bg-[#16362f] px-4 py-2 text-sm font-semibold text-[#f6f2ea] transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            Enquire now
          </Link>

          <button
            onClick={() => setMobileMenuOpen((value) => !value)}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#132a23] transition-transform hover:-translate-y-0.5 md:hidden",
            )}
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="border-t border-black/5 bg-[#f6f2ea] px-4 pb-5 pt-2 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 text-sm font-medium text-[#4a5b54]">
            <Link href="/#doctors" className="rounded-2xl px-4 py-3 transition-colors hover:bg-black/5">
              Doctors
            </Link>
            <Link href="/#tests" className="rounded-2xl px-4 py-3 transition-colors hover:bg-black/5">
              Tests
            </Link>
            <Link href="/#inquiry" className="rounded-2xl px-4 py-3 transition-colors hover:bg-black/5">
              Book consultation
            </Link>
            <Link href="/admin" className="rounded-2xl px-4 py-3 transition-colors hover:bg-black/5">
              Admin
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
