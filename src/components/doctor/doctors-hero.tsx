"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"

type DoctorsHeroProps = {
  totalDoctors: number
  totalDepartments: number
  minMrp: number
  maxMrp: number
  accentColor?: string
  gradientFrom?: string
  gradientVia?: string
  gradientTo?: string
  highlightColor?: string
  titleText?: string
  subtitleText?: string
  primaryCta?: string
  secondaryCta?: string
  badgeText?: string
}

export function DoctorsHero({ 
  totalDoctors, 
  totalDepartments, 
  accentColor = "#0078a3",
  gradientFrom = "#00415a",
  gradientVia = "#005d7d",
  gradientTo = "#0078a3",
  highlightColor = "#87E3D5",
  titleText = "Connecting You with the Region's",
  subtitleText = "Leading Specialists",
  primaryCta = "Book a Consultation",
  secondaryCta = "Explore Specialties",
  badgeText = "Verified Medical Specialists",
}: DoctorsHeroProps) {
  return (
    <div className="flex flex-col gap-12 font-sans w-full relative">
      {/* ── Mockup-Perfect Branded Hero Banner ── */}
      <div 
        className="relative w-full rounded-2xl border border-white/10 py-12 px-6 md:py-20 md:px-12 lg:px-16 text-white overflow-visible shadow-[0_30px_70px_rgba(0,0,0,0.18)] flex flex-col lg:flex-row items-center justify-between gap-10 min-h-[500px] md:min-h-[540px]"
        style={{ background: `linear-gradient(135deg, ${gradientFrom}, ${gradientVia}, ${gradientTo})` }}
      >
        
        {/* Subtle glowing highlights for modern premium design */}
        <div className="absolute -top-40 -right-40 w-[450px] h-[450px] rounded-full bg-white/5 blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-[450px] h-[450px] rounded-full bg-white/5 blur-[100px] pointer-events-none" />

        {/* Decorative Grid Pattern Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none rounded-2xl overflow-hidden">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid-pattern)" />
          </svg>
        </div>

        {/* Left Column: Title, Subtext, Appointment Button, Stats */}
        <div className="flex flex-col items-start text-left w-full lg:max-w-2xl z-10 gap-6">
          <Badge
            variant="outline"
            className="w-fit border-white/20 bg-white/10 text-white/80 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.15em] rounded-2xl shadow-inner flex items-center gap-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/80 animate-pulse" />
            {badgeText}
          </Badge>

          <h1 className="text-[2.2rem] sm:text-[3.2rem] md:text-[4rem] lg:text-[4.4rem] font-light tracking-tight text-white/95 leading-[1.1] max-w-xl">
            {titleText} <span className="font-medium" style={{ color: highlightColor }}>{subtitleText}</span>
          </h1>

          <p className="text-white/70 text-sm md:text-base max-w-lg leading-relaxed font-light">
            Consult with top-rated medical practitioners across specialized fields. Receive expert clinical evaluations and personalized treatments tailored to your complete well-being.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-2">
            <Link
              href="#directory"
              className="inline-flex h-12 items-center justify-center rounded-2xl bg-white hover:bg-slate-50 font-medium px-8 text-sm transition-all duration-200 active:scale-[0.98] cursor-pointer shadow-lg w-fit"
              style={{ color: accentColor }}
            >
              {primaryCta}
            </Link>
            <Link
              href="#directory"
              className="inline-flex h-12 items-center justify-center rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium px-8 text-sm transition-all duration-200 active:scale-[0.98] cursor-pointer backdrop-blur-sm w-fit"
            >
              {secondaryCta}
            </Link>
          </div>

          {/* Horizontal Stats Row inside Banner */}
          <div className="flex flex-wrap items-center gap-8 md:gap-12 border-t border-white/10 pt-8 mt-4 w-full">
            <div className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-medium tracking-tight text-white">24/7</span>
              <span className="text-[10px] text-white/50 font-light uppercase tracking-wider">Emergency Care</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-medium tracking-tight text-white">{totalDoctors}+</span>
              <span className="text-[10px] text-white/50 font-light uppercase tracking-wider">On-Duty Doctors</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-2xl md:text-3xl font-medium tracking-tight text-white">{totalDepartments}</span>
              <span className="text-[10px] text-white/50 font-light uppercase tracking-wider">Specialties</span>
            </div>
          </div>
        </div>

        {/* Right Column Layout: Desktop (Absolute Pop-out) & Mobile (Inside Banner) */}
        
        {/* Mobile Right Column: Side-by-side overlapping doctor images */}
        <div className="relative w-full lg:hidden flex items-end justify-center h-[280px] sm:h-[340px] md:h-[380px] mt-6 overflow-visible z-10">
          {/* Glowing BG Ring */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] -z-10">
            <div className="absolute inset-0 rounded-full scale-[0.8] blur-xl" style={{ backgroundColor: `${accentColor}40` }} />
            <div className="absolute inset-0 border border-dashed border-white/20 rounded-full scale-95 pointer-events-none" />
            <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-110 pointer-events-none" />
          </div>
          
          {/* Doctres (Female Doctor) - Left Overlap */}
          <img
            src="/doctres.png"
            alt="Doctor Specialist Female"
            className="h-[105%] w-auto object-contain object-bottom absolute bottom-0 left-[15%] sm:left-[22%] z-20 drop-shadow-[-10px_16px_24px_rgba(0,0,0,0.3)] filter saturate-[1.05]"
          />
          
          {/* Doctor1 (Male Doctor) - Right Overlap */}
          <img
            src="/doctor1.png"
            alt="Doctor Specialist Male"
            className="h-[100%] w-auto object-contain object-bottom absolute bottom-0 right-[15%] sm:right-[22%] z-10 drop-shadow-[10px_16px_24px_rgba(0,0,0,0.3)] filter saturate-[1.02] scale-[0.94] translate-y-[2%] brightness-[0.95]"
          />
        </div>

        {/* Desktop Spacer: Reserves space on the right of the text */}
        <div className="hidden lg:block lg:w-[38%] xl:w-[35%] shrink-0" />

        {/* Desktop Right Column: Pop-out from bottom edge with 2 overlapping doctors */}
        <div className="hidden lg:flex absolute bottom-0 right-6 xl:right-12 w-[42%] xl:w-[38%] h-[112%] items-end justify-center z-10 overflow-visible pointer-events-none">
          {/* Concentric rings backing */}
          <div className="absolute top-[48%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] -z-10">
            <div className="absolute inset-0 rounded-full scale-[0.8] blur-xl" style={{ backgroundColor: `${accentColor}40` }} />
            <div className="absolute inset-0 border border-dashed border-white/25 rounded-full scale-95 pointer-events-none" />
            <div className="absolute inset-0 border border-dashed border-white/10 rounded-full scale-110 pointer-events-none" />
          </div>

          {/* Doctres (Female Doctor) - Left Overlap */}
          <img
            src="/doctres.png"
            alt="Doctor Specialist Female"
            className="h-[106%] w-auto object-contain object-bottom absolute bottom-0 left-[8%] z-20 drop-shadow-[-15px_20px_35px_rgba(0,0,0,0.35)] filter saturate-[1.05]"
          />

          {/* Doctor1 (Male Doctor) - Right Overlap */}
          <img
            src="/doctor1.png"
            alt="Doctor Specialist Male"
            className="h-[100%] w-auto object-contain object-bottom absolute bottom-0 right-[8%] z-10 drop-shadow-[15px_20px_35px_rgba(0,0,0,0.35)] filter saturate-[1.02] scale-[0.93] translate-y-[3%] brightness-[0.96]"
          />
        </div>
      </div>
    </div>
  )
}
