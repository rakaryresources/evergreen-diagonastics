"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[#10211c] text-[#d8e2db]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
        <div className="max-w-md space-y-4">
          <Link href="/" className="inline-flex items-center gap-3 text-lg font-semibold text-white">
            <span className="grid size-9 place-items-center rounded-2xl bg-[#7cc8b0] text-sm font-bold text-[#10211c]">
              E
            </span>
            Evergreen Diagnostics
          </Link>
          <p className="text-sm leading-7 text-[#b8c7bf]">
            Doctor profiles, diagnostic test details, and quick consultation enquiries in one clear flow.
          </p>
        </div>

        <div className="space-y-4 text-sm">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7cc8b0]">Navigate</h4>
          <ul className="space-y-2 text-[#d8e2db]">
            <li><Link href="/#doctors" className="transition-colors hover:text-white">Doctors</Link></li>
            <li><Link href="/#tests" className="transition-colors hover:text-white">Tests</Link></li>
            <li><Link href="/#inquiry" className="transition-colors hover:text-white">Book consultation</Link></li>
            <li><Link href="/admin" className="transition-colors hover:text-white">Admin</Link></li>
          </ul>
        </div>

        <div className="space-y-4 text-sm">
          <h4 className="text-xs font-semibold uppercase tracking-[0.3em] text-[#7cc8b0]">Contact</h4>
          <ul className="space-y-2 text-[#d8e2db]">
            <li>Front desk: +91 90000 00000</li>
            <li>Email: hello@evergreendiagnostics.example</li>
            <li>Hours: 8:00 AM to 8:00 PM</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-xs text-[#8ea69a] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>&copy; {new Date().getFullYear()} Evergreen Diagnostics</span>
          <span>Lead-generation website powered by Next.js server actions.</span>
        </div>
      </div>
    </footer>
  )
}
