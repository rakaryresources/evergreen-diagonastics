"use client"

import React from "react"
import { DashboardMockup } from "./dashboard-mockup"

export function HeroSection() {
  return (
    <section className="bg-white pt-2 pb-20 relative">
      <div className="mx-auto px-4 md:px-6 w-full">
        {/* Rounded Forest Green Hero Container */}
        <div
          className="rounded-3xl pt-16 pb-40 md:pt-24 md:pb-52 px-6 md:px-12 relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: "url('/hero.png')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/75"></div>
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[720px] rounded-full bg-sky-400/15 blur-[120px]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_55%)]"></div>
          {/* Subtle Grid Backdrop overlay */}
          {/* <div className="absolute inset-0 opacity-[0.08] pointer-events-none">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#hero-grid)" />
            </svg>
          </div> */}

          {/* Text Content */}
          <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Version Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] tracking-tight uppercase text-white/80 backdrop-blur-md mb-8">
              Healthcare Enquiries Made Simple
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(2.6rem,6vw,4.6rem)] text-white tracking-tight leading-[1.05]">
              Find doctors and lab tests,
              <span className="block text-white/90">without the hassle.</span>
            </h1>

            {/* Subtext Description */}
            <p className="text-white/75 text-md max-w-[56ch] mt-6 mb-9 leading-[1.7]">
              Browse verified specialists, diagnostic tests, and health packages. Submit an enquiry and our team will call you back to confirm everything — simple, straightforward, and stress-free.
            </p>

            {/* Email Input Field & Glow Button inside a unified pill container */}
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-lg">
              <div className="flex items-center bg-white/10 border border-white/15 rounded-lg px-4 py-2 flex-1 focus-within:border-white/30 focus-within:bg-white/15 transition-all">
                <input
                  type="email"
                  placeholder="Enter your email to get started"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/35 outline-none"
                />
              </div>
              <div className="flex items-center gap-3 justify-center">
                <button className="bg-[#e5a93b] hover:bg-[#d89727] text-[#0078a3] font-semibold px-7 py-2 rounded-lg transition-all active:scale-98 cursor-pointer text-sm tracking-wide">
                  Get started
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Dashboard Mockup - Pushed upwards to overlap the Hero section container */}
        <div className="max-w-6xl mx-auto -mt-28 md:-mt-36 px-6 md:px-8 relative z-20">
          <DashboardMockup />
        </div>
      </div>
    </section>
  )
}