"use client"

import { useState, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, Package, ArrowRight } from "@/components/ui/icons"
import { MedicineCard } from "./medicine-card"
import Link from "next/link"

export type MedicineDirectoryItem = {
  id: string
  name: string
  description: string
  price: number
  stock: number
}

export function MedicineDirectory({
  medicines,
  accentColor = "#22c55e",
}: {
  medicines: MedicineDirectoryItem[]
  accentColor?: string
}) {
  const [search, setSearch] = useState("")

  const filtered = useMemo(() => {
    return medicines.filter((m) => {
      return (
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.description.toLowerCase().includes(search.toLowerCase())
      )
    })
  }, [medicines, search])

  // ── Empty state: no medicines in database ──
  if (medicines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white py-24 text-center shadow-sm">
        <div
          className="flex h-16 w-16 items-center justify-center rounded-2xl mb-5"
          style={{ backgroundColor: `${accentColor}12`, color: accentColor }}
        >
          <Package size={28} aria-hidden="true" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">No medicines available</h3>
        <p className="text-sm text-slate-500 mt-2 max-w-sm leading-relaxed">
          Our pharmacy catalog is currently being updated. Check back soon for a full range of genuine medicines and health essentials.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-7">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold text-white transition-all duration-200 active:scale-[0.98] shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            Contact us for orders
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <Link
            href="/doctors"
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-slate-300 active:scale-[0.98]"
          >
            Browse doctors
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Search Section */}
      <div className="relative group max-w-xl">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b] transition-colors duration-200 group-focus-within:text-[var(--accent)]"
          aria-hidden="true"
        />
        <Input
          placeholder="Search medicines by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-11 w-full rounded-2xl border-[#e2ecf0] bg-white pl-10 pr-4 text-sm placeholder:text-[#64748b] transition-all duration-300 focus-visible:ring-[var(--accent)]/15 shadow-sm"
          style={{ "--accent": accentColor } as React.CSSProperties}
        />
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((medicine, i) => (
            <MedicineCard
              key={medicine.id}
              id={medicine.id}
              name={medicine.name}
              description={medicine.description}
              price={medicine.price}
              stock={medicine.stock}
              index={i}
              accentColor={accentColor}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#e2ecf0] bg-white py-20 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4f8fa] text-[#64748b] mb-4">
            <SlidersHorizontal size={22} aria-hidden="true" />
          </div>
          <p className="text-base font-semibold" style={{ color: accentColor }}>
            No medicines found
          </p>
          <p className="text-xs text-[#64748b] mt-1 max-w-[28ch] leading-relaxed">
            We couldn&apos;t find any medicine matching your search query.
          </p>
          <button
            onClick={() => setSearch("")}
            className="mt-5 rounded-xl border border-[#e2ecf0] bg-white px-4 py-2 text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
            style={{ color: accentColor }}
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  )
}
