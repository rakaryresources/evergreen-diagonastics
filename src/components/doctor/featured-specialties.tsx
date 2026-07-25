import Link from "next/link"

const specialties = [
  {
    name: "Cardiology",
    color: "#ec4899",
    bgLight: "bg-pink-50",
    bgHover: "group-hover:bg-pink-100",
    borderHover: "group-hover:border-pink-300",
    textColor: "text-pink-600",
    path: "#Cardiology",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12h2.22l1.5-2.5 2 5 1.5-3.5 1.5 2h2.22" className="specialty-heartline animate-pulse" strokeWidth="1.5" stroke="#ec4899" />
      </svg>
    ),
  },
  {
    name: "Dental Clinic",
    color: "#ec4899",
    bgLight: "bg-pink-50",
    bgHover: "group-hover:bg-pink-100",
    borderHover: "group-hover:border-pink-300",
    textColor: "text-pink-600",
    path: "#Dental",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2C8.5 2 6 3.5 6 6.5c0 1.2.3 2.1.8 2.8.5.7.8 1.4.8 2.2 0 1.8-1 3.5-1 5.5 0 2.2 2.2 4 4.4 4 1 0 1.8-.3 2.5-.8.5.3 1 .5 1.5.5s1-.2 1.5-.5c.7.5 1.5.8 2.5.8 2.2 0 4.4-1.8 4.4-4 0-2-1-3.7-1-5.5 0-.8.3-1.5.8-2.2.5-.7.8-1.6.8-2.8C18 3.5 15.5 2 12 2Z" />
        <path d="M12 6V2" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Orthopedics",
    color: "#ec4899",
    bgLight: "bg-pink-50",
    bgHover: "group-hover:bg-pink-100",
    borderHover: "group-hover:border-pink-300",
    textColor: "text-pink-600",
    path: "#Orthopeadic",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M8 3h8M12 3v18M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <circle cx="12" cy="7" r="2" />
        <circle cx="12" cy="15" r="3" />
        <path d="M8 21h8" />
      </svg>
    ),
  },
  {
    name: "Pediatrics",
    color: "#0ea5e9",
    bgLight: "bg-sky-50",
    bgHover: "group-hover:bg-sky-100",
    borderHover: "group-hover:border-sky-300",
    textColor: "text-sky-600",
    path: "#Pediatrician",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M10 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <path d="M14 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        <circle cx="6" cy="10" r="1.5" />
        <circle cx="8" cy="13" r="1.5" />
        <circle cx="11" cy="14" r="1.5" />
        <circle cx="15" cy="7" r="1.5" />
        <circle cx="17" cy="10" r="1.5" />
        <circle cx="18" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    name: "Gastroenterology",
    color: "#f97316",
    bgLight: "bg-orange-50",
    bgHover: "group-hover:bg-orange-100",
    borderHover: "group-hover:border-orange-300",
    textColor: "text-orange-600",
    path: "#Gastroenterologist",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3c-1.2 0-2.4.6-3.1 1.6C7.3 6.6 6 9.8 6 13c0 4.4 3.6 8 8 8s7-3.6 7-8c0-2-1.5-4-3-5.5S15 4.5 13.5 4c-.5-.2-1-.3-1.5-.3Z" />
        <path d="M10 8c.5-1 1-1.5 2-1.5" />
        <path d="M8 13c0-2.2 1.8-4 4-4" />
      </svg>
    ),
  },
  {
    name: "General Surgery",
    color: "#ec4899",
    bgLight: "bg-pink-50",
    bgHover: "group-hover:bg-pink-100",
    borderHover: "group-hover:border-pink-300",
    textColor: "text-pink-600",
    path: "#General%20Surgeon",
    Icon: (props: React.SVGProps<SVGSVGElement>) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14.5 2.5 21.5 9.5 8.5 22.5 5 22.5 1.5 19 1.5 15.5 Z" />
        <line x1="8.5" y1="22.5" x2="1.5" y2="15.5" />
        <line x1="14.5" y1="2.5" x2="5" y2="12" />
        <circle cx="18" cy="6" r="1" fill="currentColor" />
      </svg>
    ),
  },
]

export function FeaturedSpecialties() {
  return (
    <>
      <section className="relative border-t border-[#e2ecf0]/60 bg-white px-6 py-16 md:px-8 md:py-24 font-sans">
        {/* Subtle decorative background pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#e2ecf0_1px,transparent_1px)] [background-size:32px_32px] opacity-25" aria-hidden="true" />
        
        <div className="relative mx-auto max-w-[1080px]">
          <h2 className="text-[2.5rem] font-medium tracking-tight text-slate-800 md:text-[3.2rem]">
            Our Service
          </h2>

          {/* Service Cards (2 Columns) */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {/* Card 1: Advanced Diagnostics — ORANGE */}
            <div className="group relative flex items-center justify-between overflow-hidden rounded-[36px] border border-orange-200/60 bg-orange-50/40 p-8 md:p-10 transition-all duration-300 hover:border-orange-400/40 hover:shadow-[0_20px_60px_rgba(249,115,22,0.12)] soft-card hover:soft-card-lg active:soft-inset active:scale-[0.99]">
              {/* Colored top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500" />
              
              <div className="flex flex-col justify-between h-full z-10 pr-4">
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-orange-600 md:text-2xl">
                    Advanced Diagnostics
                  </h3>
                  <ul className="mt-6 flex flex-col gap-2.5 text-xs font-medium text-slate-600 md:text-sm">
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      Routine Blood Exams
                    </li>
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1 delay-75">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      FBS & HbA1c Analysis
                    </li>
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1 delay-150">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                      Complete Hemogram
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                  <Link
                    href="/tests"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 text-xs font-semibold text-orange-600 transition-all duration-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-md active:scale-95"
                  >
                    Browse Tests
                  </Link>
                </div>
              </div>
              
              {/* Microscope Animated SVG on the Right — ORANGE */}
              <div className="relative w-[130px] h-[150px] md:w-[150px] md:h-[180px] shrink-0 transition-all duration-500 group-hover:scale-[1.03]">
                <svg
                  className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(249,115,22,0.08)]"
                  viewBox="0 0 140 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="microscope-glow-orange" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f97316" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
                    </linearGradient>
                    <radialGradient id="lens-shimmer-orange" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                      <stop offset="70%" stopColor="#fff7ed" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#f97316" stopOpacity="0.1" />
                    </radialGradient>
                  </defs>
                  
                  <circle cx="95" cy="80" r="45" stroke="#fed7aa" strokeWidth="1" strokeDasharray="3, 5" opacity="0.4" />
                  <circle cx="95" cy="80" r="30" stroke="#fed7aa" strokeWidth="0.8" strokeDasharray="2, 3" opacity="0.4" />
                  <line x1="95" y1="30" x2="95" y2="130" stroke="#fed7aa" strokeWidth="0.8" strokeDasharray="2, 4" opacity="0.3" />
                  <line x1="45" y1="80" x2="145" y2="80" stroke="#fed7aa" strokeWidth="0.8" strokeDasharray="2, 4" opacity="0.3" />

                  <rect x="15" y="132" width="65" height="8" rx="4" fill="#f97316" />
                  <rect x="22" y="128" width="51" height="4" rx="2" fill="#f97316" opacity="0.9" />
                  <path d="M 58 128 Q 72 128 72 90 T 56 46" fill="none" stroke="#f97316" strokeWidth="6.5" strokeLinecap="round" />
                  <path d="M 58 128 Q 72 128 72 90 T 56 46" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
                  <rect x="20" y="98" width="46" height="5" rx="2" fill="#f97316" />
                  <rect x="36" y="103" width="14" height="6" fill="#94a3b8" opacity="0.6" />
                  <polygon points="38,103 48,103 45,98 41,98" fill="#fb923c" opacity="0.3" />
                  <rect x="26" y="95" width="34" height="3" rx="0.5" fill="#fed7aa" opacity="0.75" />
                  <circle cx="43" cy="96.5" r="2.5" fill="#f97316" className="specimen-pulse" />

                  <circle cx="68" cy="108" r="6.5" fill="#f97316" className="focus-knob" />
                  <circle cx="68" cy="108" r="4.5" fill="#fb923c" />
                  <circle cx="68" cy="108" r="1.5" fill="white" />
                  <circle cx="64" cy="94" r="4.5" fill="#f97316" className="focus-knob-fine" />
                  <circle cx="64" cy="94" r="2.5" fill="#94a3b8" />

                  <rect x="38" y="24" width="7" height="18" fill="#f97316" transform="rotate(-15 38 24)" />
                  <rect x="36" y="18" width="11" height="6" rx="1" fill="#94a3b8" transform="rotate(-15 36 18)" />
                  <rect x="36" y="16" width="11" height="2" rx="0.5" fill="#f97316" transform="rotate(-15 36 16)" />
                  <path d="M 33 46 L 57 46 L 50 60 L 40 60 Z" fill="#f97316" stroke="#f97316" strokeWidth="1" />
                  <rect x="40" y="60" width="7" height="15" fill="#94a3b8" stroke="#f97316" strokeWidth="1" />
                  <rect x="41.5" y="75" width="4" height="4" fill="#fb923c" />
                  <rect x="49" y="58" width="6" height="12" fill="#f97316" stroke="#f97316" strokeWidth="1" transform="rotate(30 49 58)" />

                  <g className="magnifier-viewer">
                    <circle cx="95" cy="80" r="32" fill="#fff7ed" stroke="#f97316" strokeWidth="2.5" />
                    <circle cx="95" cy="80" r="30" fill="url(#lens-shimmer-orange)" />
                    <circle cx="82" cy="66" r="4.5" fill="#f97316" fillOpacity="0.85" className="cell-cell cell-a" />
                    <circle cx="82" cy="66" r="2.5" fill="#ea580c" fillOpacity="0.4" />
                    <circle cx="108" cy="94" r="5.5" fill="#fb923c" fillOpacity="0.75" className="cell-cell cell-b" />
                    <circle cx="108" cy="94" r="3.5" fill="white" fillOpacity="0.3" />
                    <circle cx="112" cy="64" r="3.5" fill="#fdba74" fillOpacity="0.8" className="cell-cell cell-c" />
                    <circle cx="78" cy="92" r="5.0" fill="#f97316" fillOpacity="0.5" className="cell-cell cell-d" />
                    <g className="cell-cell cell-center" transform="translate(95, 78)">
                      <circle cx="0" cy="0" r="8" fill="none" stroke="#f97316" strokeWidth="1.2" strokeDasharray="3, 1" />
                      <circle cx="0" cy="0" r="4.5" fill="#f97316" fillOpacity="0.9" />
                      <circle cx="0" cy="0" r="1.5" fill="white" />
                      <path d="M -11 -6 L -11 -11 L -6 -11" stroke="#fb923c" strokeWidth="1" fill="none" />
                      <path d="M 6 -11 L 11 -11 L 11 -6" stroke="#fb923c" strokeWidth="1" fill="none" />
                      <path d="M 11 6 L 11 11 L 6 11" stroke="#fb923c" strokeWidth="1" fill="none" />
                      <path d="M -6 11 L -11 11 L -11 6" stroke="#fb923c" strokeWidth="1" fill="none" />
                    </g>
                    <line x1="65" y1="80" x2="125" y2="80" stroke="#f97316" strokeWidth="1.5" strokeOpacity="0.7" className="lens-scanner-beam" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Card 2: Specialist Consults — PINK */}
            <div className="group relative flex items-center justify-between overflow-hidden rounded-[36px] border border-pink-200/60 bg-pink-50/40 p-8 md:p-10 transition-all duration-300 hover:border-pink-400/40 hover:shadow-[0_20px_60px_rgba(236,72,153,0.12)] soft-card hover:soft-card-lg active:soft-inset active:scale-[0.99]">
              {/* Colored top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-pink-500" />
              
              <div className="flex flex-col justify-between h-full z-10 pr-4">
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-pink-600 md:text-2xl">
                    Specialist Consults
                  </h3>
                  <ul className="mt-6 flex flex-col gap-2.5 text-xs font-medium text-slate-600 md:text-sm">
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                      Cardiology & ECG Profiling
                    </li>
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1 delay-75">
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                      Neurology Consultations
                    </li>
                    <li className="flex items-center gap-1.5 transition-transform duration-350 group-hover:translate-x-1 delay-150">
                      <span className="h-1.5 w-1.5 rounded-full bg-pink-500" />
                      Orthopedics & Spine Care
                    </li>
                  </ul>
                </div>
                <div className="mt-8">
                  <a
                    href="#directory"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-pink-200 bg-white px-4 text-xs font-semibold text-pink-600 transition-all duration-200 hover:bg-pink-500 hover:text-white hover:border-pink-500 hover:shadow-md active:scale-95"
                  >
                    Meet Doctors
                  </a>
                </div>
              </div>

              {/* Stethoscope Animated SVG on the Right — PINK */}
              <div className="relative w-[130px] h-[150px] md:w-[150px] md:h-[180px] shrink-0 transition-all duration-500 group-hover:scale-[1.03]">
                <svg
                  className="w-full h-full object-contain filter drop-shadow-[0_8px_16px_rgba(236,72,153,0.08)]"
                  viewBox="0 0 140 160"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="consult-shimmer-pink" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#fce7f3" stopOpacity="0.2" />
                    </radialGradient>
                  </defs>
                  
                  <circle cx="50" cy="115" r="45" stroke="#fbcfe8" strokeWidth="1" strokeDasharray="3, 5" opacity="0.4" />
                  <path d="M 10 75 Q 35 45 70 45 T 130 75" stroke="#fbcfe8" strokeWidth="0.8" strokeDasharray="2, 4" opacity="0.3" />

                  <path
                    d="M 5 80 H 38 L 42 70 L 46 95 L 50 62 L 55 105 L 59 86 L 63 92 L 66 80 H 135"
                    stroke="#fbcfe8"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.5"
                  />
                  <path
                    d="M 5 80 H 38 L 42 70 L 46 95 L 50 62 L 55 105 L 59 86 L 63 92 L 66 80 H 135"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="40 160"
                    className="consult-ecg-wave"
                  />

                  <path d="M 52 42 C 52 22, 38 18, 32 30" fill="none" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 68 42 C 68 22, 82 18, 88 30" fill="none" stroke="#ec4899" strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="32" cy="30" r="3.2" fill="#ec4899" />
                  <circle cx="88" cy="30" r="3.2" fill="#ec4899" />
                  <path d="M 48 42 L 72 42" stroke="#94a3b8" strokeWidth="1.5" />
                  <polygon points="56,42 64,42 60,50" fill="#ec4899" />
                  <path d="M 52 42 C 52 50, 60 55, 60 55" fill="none" stroke="#ec4899" strokeWidth="2.2" />
                  <path d="M 68 42 C 68 50, 60 55, 60 55" fill="none" stroke="#ec4899" strokeWidth="2.2" />
                  <path d="M 60 55 C 60 75, 25 80, 25 102 C 25 118, 42 128, 50 115" fill="none" stroke="#ec4899" strokeWidth="4.2" strokeLinecap="round" className="steth-tube-bend" />

                  <g transform="translate(50, 115) rotate(15)" className="steth-chestpiece">
                    <rect x="-3" y="-12" width="6" height="12" fill="#94a3b8" stroke="#ec4899" strokeWidth="1" />
                    <path d="M -10 -2 L 10 -2 L 8 6 L -8 6 Z" fill="#94a3b8" stroke="#ec4899" strokeWidth="1.2" />
                    <rect x="-14" y="6" width="28" height="4" rx="1" fill="#ec4899" />
                    <circle cx="0" cy="8" r="15" fill="none" stroke="#ec4899" strokeWidth="1" strokeOpacity="0.4" className="diaphragm-ping" />
                  </g>

                  <g className="consult-message-bubble">
                    <rect x="72" y="90" width="60" height="48" rx="10" fill="white" stroke="#fbcfe8" strokeWidth="1.2" />
                    <g transform="translate(82, 102)">
                      <circle cx="10" cy="10" r="10" fill="#fce7f3" />
                      <circle cx="10" cy="7.5" r="3.5" fill="#ec4899" />
                      <path d="M 5 16.5 C 5 12.5, 15 12.5, 15 16.5 Z" fill="#ec4899" />
                      <path d="M 8 11.5 C 8 13.5, 12 13.5, 12 11.5" stroke="white" strokeWidth="0.8" fill="none" />
                    </g>
                    <rect x="108" y="104" width="18" height="3" rx="1.5" fill="#ec4899" opacity="0.8" />
                    <rect x="108" y="112" width="12" height="2.5" rx="1.25" fill="#94a3b8" opacity="0.6" />
                    <circle cx="123" cy="98" r="3" fill="#ec4899" className="consult-live-dot" />
                    <circle cx="123" cy="98" r="6.5" fill="none" stroke="#ec4899" strokeWidth="0.8" className="consult-live-ping" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

          {/* Specialty Selector Cards (3 Columns / 2 Columns) — Color-coded */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {specialties.map(({ name, path, Icon, color, bgLight, bgHover, borderHover, textColor }) => (
              <a
                key={name}
                href={path}
                className={`group flex h-16 items-center justify-start rounded-[24px] border border-slate-200/60 bg-slate-50/60 px-5 text-left text-[14px] font-medium transition-all duration-300 hover:bg-white hover:shadow-md hover:scale-[1.02] active:scale-[0.98] ${borderHover}`}
                style={{ "--accent": color } as React.CSSProperties}
              >
                <span 
                  className={`mr-3.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200/50 transition-all duration-300 group-hover:scale-105 group-hover:shadow-sm`}
                  style={{ color: color, borderColor: `${color}30` }}
                >
                  <Icon className="h-5 w-5 transition-all duration-300" />
                </span>
                <span 
                  className="font-semibold text-slate-700 group-hover:text-[var(--accent)] transition-colors duration-300"
                  style={{ "--accent": color } as React.CSSProperties}
                >
                  {name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Scope-specific styling for advanced micro-interactions */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Advanced Diagnostics Microscope Animations */
        @keyframes specimenPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.35); opacity: 1; fill: #fb923c; }
        }
        .specimen-pulse {
          transform-box: fill-box;
          transform-origin: center;
          animation: specimenPulse 2s infinite ease-in-out;
        }

        @keyframes knobRotate {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(12deg); }
        }
        .group:hover .focus-knob {
          transform-box: fill-box;
          transform-origin: center;
          animation: knobRotate 2.5s infinite ease-in-out;
        }
        .group:hover .focus-knob-fine {
          transform-box: fill-box;
          transform-origin: center;
          animation: knobRotate 2s infinite ease-in-out reverse;
        }

        /* Magnified Viewer Floating Cells */
        @keyframes floatCell {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(2px, -3px); }
        }
        @keyframes floatCellAlt {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-3px, 2px); }
        }
        .cell-cell {
          transform-box: fill-box;
          transform-origin: center;
        }
        .cell-a {
          animation: floatCell 4.5s infinite ease-in-out;
        }
        .cell-b {
          animation: floatCellAlt 5.5s infinite ease-in-out 1s;
        }
        .cell-c {
          animation: floatCell 5s infinite ease-in-out 0.5s;
        }
        .cell-d {
          animation: floatCellAlt 4s infinite ease-in-out 1.5s;
        }
        .cell-center {
          animation: floatCell 6s infinite ease-in-out;
        }

        @keyframes scannerSweep {
          0% { transform: translateY(-26px); opacity: 0; }
          15% { opacity: 0.7; }
          85% { opacity: 0.7; }
          100% { transform: translateY(26px); opacity: 0; }
        }
        .lens-scanner-beam {
          transform-box: fill-box;
          transform-origin: center;
          animation: scannerSweep 3.2s infinite ease-in-out;
        }

        /* Specialist Consults Stethoscope Animations */
        @keyframes ecgSweep {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
        .consult-ecg-wave {
          animation: ecgSweep 2.2s linear infinite;
        }

        @keyframes bubbleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .consult-message-bubble {
          transform-box: fill-box;
          transform-origin: center;
          animation: bubbleFloat 3.8s infinite ease-in-out;
        }

        @keyframes pulseGlow {
          100% { transform: scale(1.6); opacity: 0; }
        }
        .consult-live-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: pulseGlow 2s infinite ease-out;
        }
        .diaphragm-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: pulseGlow 2.5s infinite ease-out;
        }

        /* Specialty Heartline pulse on Card Hover */
        @keyframes pulseHeartline {
          0% { stroke-dashoffset: 30; opacity: 0.2; }
          50% { opacity: 1; }
          100% { stroke-dashoffset: 0; opacity: 0.2; }
        }
        .group:hover .specialty-heartline {
          stroke-dasharray: 8 16;
          animation: pulseHeartline 1.4s linear infinite;
        }
        .group:hover .group-hover\\:rotate-6 {
          transform: rotate(6deg);
        }
      `}} />
    </>
  )
}
