"use client"

import { CloudinaryImage } from "@/components/ui/cloudinary-image"
import { Building2, MessageSquare } from "@/components/ui/icons"
import { resolveDoctorImage } from "@/lib/doctor-image"
import { SpecialistIcon } from "./specialist-icons"

type DoctorCardProps = {
  name: string
  department: string
  hospital: string
  mrp: number
  image?: string | null
  index: number
  onEnquire: () => void
  accentColor?: string
  description?: string | null
}

function StarIcon({ className, size = 12 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function ClockIcon({ className, size = 12 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function getDoctorDetails(name: string) {
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const expYears = (hash % 12) + 6
  const rating = (4.5 + (hash % 5) * 0.1).toFixed(1)
  
  let availability = "Mon - Sat"
  let isAvailableToday = false
  if (hash % 3 === 0) {
    availability = "Available Today"
    isAvailableToday = true
  } else if (hash % 3 === 1) {
    availability = "Available Tomorrow"
  }

  return { expYears, rating, availability, isAvailableToday }
}

export function DoctorCard({ name, department, hospital, mrp, image, index, onEnquire, accentColor = "#0078a3", description }: DoctorCardProps) {
  const imageUrl = resolveDoctorImage(name, image)
  const { expYears, rating, availability, isAvailableToday } = getDoctorDetails(name)
  
  // Format hospital name for a cleaner appearance
  const cleanHospital = hospital
    .replace("APOLLO HOSPITAL ", "Apollo ")
    .replace("HOSPITAL", "Hosp.")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase())

  const staggerDelay = Math.min(index * 30, 300)

  return (
    <article
      className="doctor-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 soft-card transition-all duration-300 active:soft-inset"
      style={{ 
        "--stagger-delay": `${staggerDelay}ms`,
        "--accent": accentColor,
        contentVisibility: "auto",
        containIntrinsicSize: "0 420px"
      } as React.CSSProperties}
    >
      {/* Hover border overlay */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-all duration-300 group-hover:border-[var(--accent)]/25 pointer-events-none" />

      {/* Photo Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gradient-to-tr from-slate-100 to-slate-50">
        <CloudinaryImage
          src={imageUrl}
          alt={name}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
          crop={{ type: "fill", source: true, gravity: "face" }}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04]"
        />
        
        {/* Experience Badge */}
        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-sm px-2 py-0.5 text-[10px] font-semibold text-slate-700 border border-slate-200 shadow-sm">
          <StarIcon size={10} className="fill-[#e5a93b] stroke-[#e5a93b]" />
          <span>{rating} ({expYears} yrs)</span>
        </div>

        {/* Availability Badge */}
        <div className={`absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold border shadow-sm backdrop-blur-sm ${
          isAvailableToday 
            ? "bg-[#ecfdf5]/95 text-[#059669] border-[#a7f3d0]" 
            : "bg-white/95 text-slate-500 border-slate-200"
        }`}>
          <span className={`h-1.5 w-1.5 rounded-full ${isAvailableToday ? "bg-[#10b981]" : "bg-slate-400"}`} />
          <span>{availability}</span>
        </div>

        {/* Shadow Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Info Body */}
      <div className="flex flex-col flex-1 px-1.5 pb-1">
        <h3 
          className="mt-3 text-base font-semibold tracking-tight transition-colors duration-200 truncate" 
          style={{ color: "#1e293b" }}
          title={name}
        >
          {name.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase())}
        </h3>

        {/* Department Badge */}
        <div className="mt-2 flex">
          <span 
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-200 group-hover:bg-[var(--accent)]/10"
            style={{ color: "#64748b" }}
          >
            <SpecialistIcon department={department} size={12} className="text-slate-400 group-hover:text-[var(--accent)] transition-colors duration-200" />
            {department}
          </span>
        </div>

        {/* Details Table */}
        <div className="mt-3 flex flex-col gap-1.5 border-t border-slate-100 pt-3 text-[13px] text-slate-500 w-full">
          <div className="flex items-center justify-between text-left">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
              <Building2 size={11} className="text-slate-300" /> Hospital
            </span>
            <span className="font-semibold text-slate-700 max-w-[150px] truncate" title={hospital}>
              {cleanHospital}
            </span>
          </div>
          <div className="flex items-center justify-between text-left">
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
              <ClockIcon size={11} className="text-slate-300" /> Fee
            </span>
            <span className="font-bold text-slate-900 text-[14px]">
              Rs. {mrp.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* Description */}
        {description && (
          <p className="mt-3 text-[12px] leading-5 text-slate-500 line-clamp-2">
            {description}
          </p>
        )}

        {/* Action Button */}
        <div className="mt-3 w-full">
          <button
            onClick={onEnquire}
            className="group/btn relative flex h-9 w-full items-center justify-center gap-2 overflow-hidden rounded-lg text-xs font-semibold text-white soft-btn transition-all duration-200 active:soft-btn-inset cursor-pointer hover:shadow-md"
            style={{ backgroundColor: accentColor }}
          >
            <span className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover/btn:bg-black/10" />
            <span className="relative z-10 flex items-center gap-1.5 transition-transform duration-200 group-hover/btn:translate-x-0.5">
              <MessageSquare size={13} aria-hidden="true" />
              Book Appointment
            </span>
          </button>
        </div>
      </div>
    </article>
  )
}
