"use client"

import Link from "next/link"

export function ClinicGrowth() {
  const items = [
    {
      num: "01",
      title: "Task Management",
      desc: "Schedule patient bookings, assign phlebotomists, and streamline clinical task distribution from a single console."
    },
    {
      num: "02",
      title: "Collaboration Tools",
      desc: "Enable secure messaging and report sharing between lab technicians, doctors, and clinic administrators."
    },
    {
      num: "03",
      title: "Time Tracking",
      desc: "Monitor specimen turnaround times (TAT) and track processing phases to ensure reports are delivered on schedule."
    },
    {
      num: "04",
      title: "Automated Alerts",
      desc: "Send instant SMS, email, and WhatsApp notifications to patients as soon as reports are ready or abnormal results are flagged."
    }
  ]

  return (
    <section className="bg-[#FAF8F5] py-18 md:py-22 border border-[#F0EDE8]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Column: Wording & Circular SVG CTA */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight leading-[1.15]">
              Want to scale your diagnostic operations? <span className="block text-[#527E53] mt-1">Solution is here.</span>
            </h2>
            <p className="text-sm text-neutral-500/95 leading-relaxed max-w-[46ch]">
              Our laboratory management system is designed to enhance productivity, improve clinic communication, and keep your diagnostic pipeline on track from test booking to report delivery.
            </p>
            
            {/* Premium Circular Text CTA Badge */}
            <Link href="#" className="inline-block mt-4 relative group">
              <svg className="w-28 h-28 md:w-32 md:h-32 transition-transform duration-500 group-hover:scale-105" viewBox="0 0 120 120">
                <defs>
                  <path id="circleTextPath" d="M 60, 20 A 40,40 0 1,1 59.9,20" fill="none" />
                </defs>
                {/* Spinning circular text */}
                <g className="spin-text-badge">
                  <text className="fill-[#827D72] text-[5.5px] uppercase font-bold tracking-[0.16em] transition-colors duration-300 group-hover:fill-[#527E53]">
                    <textPath href="#circleTextPath" startOffset="0%" textLength="240" lengthAdjust="spacing">
                      get in touch • contact us now • get in touch • contact us now •
                    </textPath>
                  </text>
                </g>
                {/* Center circle */}
                <circle 
                  cx="60" 
                  cy="60" 
                  r="16" 
                  fill="white" 
                  stroke="#EBE7E0" 
                  strokeWidth="1" 
                  className="transition-colors duration-300 group-hover:stroke-[#527E53] group-hover:fill-[#FAF8F5]" 
                />
                {/* Center arrow (optically centered by shifting coordinates) */}
                <g transform="translate(60, 60)" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <path 
                    d="M -6.3 6.7 L 3.7 -3.3 M -2.3 -3.3 L 3.7 -3.3 L 3.7 0.7" 
                    stroke="#827D72" 
                    strokeWidth="1.6" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    fill="none" 
                    className="transition-colors duration-300 group-hover:stroke-[#527E53]" 
                  />
                </g>
              </svg>
            </Link>
          </div>

          {/* Right Column: 2x2 Grid with Overlapping Numbers */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#EBE7E0]/70 rounded-3xl bg-white relative">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-8 md:p-10 pt-14 md:pt-14 relative group hover:bg-[#FAF8F5]/40 transition-colors duration-500 ${
                    idx === 0 ? "md:border-r md:border-b md:border-[#EBE7E0]/70 border-b border-[#EBE7E0]/70 md:rounded-tl-[22px]" :
                    idx === 1 ? "md:border-b md:border-[#EBE7E0]/70 border-b border-[#EBE7E0]/70 md:rounded-tr-[22px]" :
                    idx === 2 ? "md:border-r md:border-[#EBE7E0]/70 border-b md:border-b-0 border-[#EBE7E0]/70 md:rounded-bl-[22px]" :
                    "md:rounded-br-[22px]"
                  }`}
                >
                  {/* Overlapping Number Tag */}
                  <div className="absolute -top-3 -left-3 w-7 h-7 rounded-md border border-[#EBE7E0] bg-[#F5F2EB] text-[#827D72] text-[10px] font-bold flex items-center justify-center z-20 shadow-sm transition-all duration-500 group-hover:bg-[#22382E] group-hover:text-[#FAF8F5] group-hover:border-[#22382E] group-hover:scale-110">
                    {item.num}
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-3">
                    <h4 className="text-base font-bold text-neutral-900 transition-colors duration-300 group-hover:text-[#527E53]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-500/90 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      
      {/* Spinning SVG Animation Style */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spinBadge {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spin-text-badge {
          transform-origin: 60px 60px;
          animation: spinBadge 24s linear infinite;
        }
        .spin-text-badge:hover {
          animation-duration: 12s;
        }
      `}} />
    </section>
  )
}
