"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "@/components/ui/icons"
import { LabTestCard } from "./lab-test-card"
import { LabTestIcon } from "./lab-test-icons"

export type LabTestDirectoryItem = {
  id: string
  name: string
  category: string
  price: number
  details: string
}

export function LabTestDirectory({ tests, accentColor = "#0078a3" }: { tests: LabTestDirectoryItem[]; accentColor?: string }) {
  const categories = useMemo(
    () => Array.from(new Set(tests.map((test) => test.category))).sort(),
    [tests],
  )
  const [search, setSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null)

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map())
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  // Scroll selected category button to center of the container
  useEffect(() => {
    const container = scrollContainerRef.current
    const key = categoryFilter !== null ? categoryFilter : "__all__"
    const btn = buttonRefs.current.get(key)
    if (container && btn) {
      const targetScrollLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2
      container.scrollTo({ left: targetScrollLeft, behavior: "smooth" })
    }
  }, [categoryFilter])

  // Compute test count for each category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    tests.forEach((test) => {
      counts[test.category] = (counts[test.category] || 0) + 1
    })
    return counts
  }, [tests])

  const filtered = useMemo(() => {
    return tests.filter((t) => {
      const matchesSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      const matchesCat = categoryFilter ? t.category === categoryFilter : true
      return matchesSearch && matchesCat
    })
  }, [tests, search, categoryFilter])

  // Handle horizontal scroll styling details
  const updateScrollArrows = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setShowLeftArrow(scrollLeft > 10)
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10)
    }
  }

  useEffect(() => {
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener("scroll", updateScrollArrows)
      // Check initial state
      updateScrollArrows()
      // Re-check on window resize
      window.addEventListener("resize", updateScrollArrows)
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", updateScrollArrows)
      }
      window.removeEventListener("resize", updateScrollArrows)
    }
  }, [categories])

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash) {
        const decoded = decodeURIComponent(hash.substring(1))
        if (categories.includes(decoded) || decoded === "all") {
          setCategoryFilter(decoded === "all" ? null : decoded)
          const el = document.getElementById("directory")
          if (el) {
            el.scrollIntoView({ behavior: "smooth" })
          }
        }
      }
    }

    handleHashChange()
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 240
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Search & Category Filter Section */}
      <div className="flex flex-col gap-5">
        {/* Search Input */}
        <div className="relative group max-w-xl">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b] transition-colors duration-200 group-focus-within:text-[var(--accent)]" aria-hidden="true" />
          <Input
            placeholder="Search by lab test name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-2xl border-[#e2ecf0] bg-white pl-10 pr-4 text-sm placeholder:text-[#64748b] transition-all duration-300 focus-visible:ring-[var(--accent)]/15 shadow-sm"
            style={{ "--accent": accentColor } as React.CSSProperties}
          />
        </div>

        {/* Categories / Specialties Horizontal Selector */}
        <div className="relative w-full">
          {/* Left fading blur overlay & arrow */}
          {showLeftArrow && (
            <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center pr-8 bg-gradient-to-r from-white via-white/80 to-transparent">
              <button
                onClick={() => scroll("left")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2ecf0] bg-white text-[#64748b] shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
                aria-label="Scroll left"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          )}

          {/* Scrolling selector container */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 pt-1"
          >
            {/* "All" Tag Button */}
            <button
              ref={(el) => { buttonRefs.current.set("__all__", el) }}
              onClick={() => setCategoryFilter(null)}
              className={`group flex items-center gap-1.5 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                categoryFilter === null
                  ? "text-white border-transparent shadow-sm scale-[1.02]"
                  : "bg-white text-[#64748b] border-[#e2ecf0]"
              }`}
              style={categoryFilter === null ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
            >
              <LabTestIcon category="all" size={13} className={categoryFilter === null ? "text-white" : "text-[#64748b] group-hover:text-[var(--accent)]"} style={categoryFilter === null ? {} : { "--accent": accentColor } as React.CSSProperties} />
              <span>All</span>
              <span className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                categoryFilter === null ? "bg-white/20 text-white" : "bg-[#f4f8fa] text-[#64748b]"
              }`}>
                {tests.length}
              </span>
            </button>

            {/* Category Tag Buttons */}
            {categories.map((cat) => {
              const count = categoryCounts[cat] || 0
              const isSelected = categoryFilter === cat

              return (
                <button
                  key={cat}
                  ref={(el) => { buttonRefs.current.set(cat, el) }}
                  onClick={() => setCategoryFilter(isSelected ? null : cat)}
                  className={`group flex items-center gap-1.5 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                    isSelected
                      ? "text-white border-transparent shadow-sm scale-[1.02]"
                      : "bg-white text-[#64748b] border-[#e2ecf0]"
                  }`}
                  style={isSelected ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                >
                  <LabTestIcon category={cat} size={13} className={isSelected ? "text-white" : "text-[#64748b] group-hover:text-[var(--accent)]"} style={isSelected ? {} : { "--accent": accentColor } as React.CSSProperties} />
                  <span>{cat}</span>
                  <span className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isSelected ? "bg-white/20 text-white" : "bg-[#f4f8fa] text-[#64748b]"
                  }`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right fading blur overlay & arrow */}
          {showRightArrow && (
            <div className="absolute right-0 top-0 bottom-0 z-10 flex items-center pl-8 bg-gradient-to-l from-white via-white/80 to-transparent">
              <button
                onClick={() => scroll("right")}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2ecf0] bg-white text-[#64748b] shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
                aria-label="Scroll right"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Results / Lab Test Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((test, i) => (
            <LabTestCard
              key={test.id}
              id={test.id}
              name={test.name}
              category={test.category}
              price={test.price}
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
          <p className="text-base font-semibold" style={{ color: accentColor }}>No tests found</p>
          <p className="text-xs text-[#64748b] mt-1 max-w-[28ch] leading-relaxed">
            We couldn't find any lab test matching your current filters or search query.
          </p>
          <button
            onClick={() => {
              setSearch("")
              setCategoryFilter(null)
            }}
            className="mt-5 rounded-xl border border-[#e2ecf0] bg-white px-4 py-2 text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
            style={{ color: accentColor }}
          >
            Clear Search & Filters
          </button>
        </div>
      )}
    </div>
  )
}
