"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "@/components/ui/icons"
import { DoctorCard } from "./doctor-card"
import { DoctorEnquiryDialog } from "./doctor-enquiry-dialog"
import { SpecialistIcon } from "./specialist-icons"

export type DoctorDirectoryItem = {
  id: string
  name: string
  department: string
  hospital: string
  mrp: number
  image: string | null
  experience: string
  description: string
}

export function DoctorDirectory({ doctors, accentColor = "#0078a3" }: { doctors: DoctorDirectoryItem[]; accentColor?: string }) {
  const [search, setSearch] = useState("")
  const [deptFilter, setDeptFilter] = useState<string | null>(null)
  const [enquiryDoctor, setEnquiryDoctor] = useState<{ name: string; department: string; hospital: string; mrp: number; image?: string | null; description?: string | null } | null>(null)

  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const buttonRefs = useRef<Map<string, HTMLButtonElement | null>>(new Map())
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const departments = useMemo(
    () => Array.from(new Set(doctors.map((d) => d.department))).sort(),
    [doctors],
  )

  // Scroll selected category button to center of the container
  useEffect(() => {
    const container = scrollContainerRef.current
    const key = deptFilter !== null ? deptFilter : "__all__"
    const btn = buttonRefs.current.get(key)
    if (container && btn) {
      const targetScrollLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2
      container.scrollTo({ left: targetScrollLeft, behavior: "smooth" })
    }
  }, [deptFilter])

  // Compute doctor count for each department
  const departmentCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    doctors.forEach((doc) => {
      counts[doc.department] = (counts[doc.department] || 0) + 1
    })
    return counts
  }, [doctors])

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchesSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.department.toLowerCase().includes(search.toLowerCase()) ||
        d.hospital.toLowerCase().includes(search.toLowerCase())
      const matchesDept = deptFilter ? d.department === deptFilter : true
      return matchesSearch && matchesDept
    })
  }, [doctors, search, deptFilter])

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
  }, [])

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash) {
        const decoded = decodeURIComponent(hash.substring(1))
        if (departments.includes(decoded) || decoded === "all") {
          setDeptFilter(decoded === "all" ? null : decoded)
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
            placeholder="Search by doctor name, specialty, or hospital..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-2xl border-[#e2ecf0] bg-white pl-10 pr-4 text-sm placeholder:text-[#64748b] transition-all duration-300 soft-input"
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2ecf0] bg-white text-[#64748b] soft-icon hover:border-[var(--accent)] hover:text-[var(--accent)] hover:soft-card-lg transition-all duration-200 active:soft-inset"
                style={{ "--accent": accentColor } as React.CSSProperties}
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
              onClick={() => setDeptFilter(null)}
              className={`group flex items-center gap-1.5 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                deptFilter === null
                  ? "text-white border-transparent soft-btn-dark scale-[1.02]"
                  : "bg-white text-[#64748b] border-[#e2ecf0] soft-pill hover:border-[var(--accent)] hover:text-[var(--accent)] hover:soft-card-lg"
              }`}
              style={deptFilter === null ? { backgroundColor: accentColor, borderColor: accentColor } : { "--accent": accentColor } as React.CSSProperties}
            >
              <SpecialistIcon department="all" size={13} className={deptFilter === null ? "text-white" : "text-[#64748b] group-hover:text-[var(--accent)]"} style={deptFilter === null ? {} : { "--accent": accentColor } as React.CSSProperties} />
              <span>All</span>
              <span className={`inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                deptFilter === null ? "bg-white/20 text-white" : "bg-[#f4f8fa] text-[#64748b]"
              }`}>
                {doctors.length}
              </span>
            </button>

            {/* Department Tag Buttons */}
            {departments.map((dept) => {
              const count = departmentCounts[dept] || 0
              const isSelected = deptFilter === dept

              return (
                <button
                  key={dept}
                  ref={(el) => { buttonRefs.current.set(dept, el) }}
                  onClick={() => setDeptFilter(isSelected ? null : dept)}
                  className={`group flex items-center gap-1.5 shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 border cursor-pointer ${
                    isSelected
                      ? "text-white border-transparent soft-btn-dark scale-[1.02]"
                      : "bg-white text-[#64748b] border-[#e2ecf0] soft-pill hover:border-[var(--accent)] hover:text-[var(--accent)] hover:soft-card-lg"
                  }`}
                  style={isSelected ? { backgroundColor: accentColor, borderColor: accentColor } : { "--accent": accentColor } as React.CSSProperties}
                >
                  <SpecialistIcon department={dept} size={13} className={isSelected ? "text-white" : "text-[#64748b] group-hover:text-[var(--accent)]"} style={isSelected ? {} : { "--accent": accentColor } as React.CSSProperties} />
                  <span>{dept}</span>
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
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2ecf0] bg-white text-[#64748b] soft-icon hover:border-[var(--accent)] hover:text-[var(--accent)] hover:soft-card-lg transition-all duration-200 active:soft-inset"
                style={{ "--accent": accentColor } as React.CSSProperties}
                aria-label="Scroll right"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Filter Results / Doctor Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((doctor, i) => (
            <DoctorCard
              key={doctor.id}
              name={doctor.name}
              department={doctor.department}
              hospital={doctor.hospital}
              mrp={doctor.mrp}
              image={doctor.image}
              index={i}
              onEnquire={() => setEnquiryDoctor(doctor)}
              accentColor={accentColor}
              description={doctor.description}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#e2ecf0] bg-white py-20 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f4f8fa] text-[#64748b] mb-4">
            <SlidersHorizontal size={22} aria-hidden="true" />
          </div>
          <p className="text-base font-semibold" style={{ color: accentColor }}>No specialists found</p>
          <p className="text-xs text-[#64748b] mt-1 max-w-[28ch] leading-relaxed">
            We couldn't find any doctor matching your current filters or search query.
          </p>
          <button
            onClick={() => {
              setSearch("")
              setDeptFilter(null)
            }}
            className="mt-5 rounded-xl border border-[#e2ecf0] bg-white px-4 py-2 text-xs font-semibold soft-card hover:soft-card-lg transition-colors active:soft-inset cursor-pointer"
            style={{ color: accentColor }}
          >
            Clear Search & Filters
          </button>
        </div>
      )}

      {/* Enquiry Form Dialog */}
      <DoctorEnquiryDialog
        doctor={enquiryDoctor}
        onClose={() => setEnquiryDoctor(null)}
      />
    </div>
  )
}
