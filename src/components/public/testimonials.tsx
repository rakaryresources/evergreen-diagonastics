"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "@/components/ui/icons"

export function Testimonials() {
  const testimonials = [
    {
      quote: "I found a great cardiologist within minutes and got a callback the same day. The whole process was so smooth — no endless phone calls to clinics.",
      author: "Rahul Sharma",
      role: "Patient, Mumbai"
    },
    {
      quote: "I needed a full-body checkup package and wasn't sure where to go. Evergreen Diagnostic & Polyclinic showed me all the options and their team called me back to confirm everything. Highly recommended!",
      author: "Priya Menon",
      role: "Patient, Bangalore"
    },
    {
      quote: "As a working professional, I barely have time to call around for appointments. Submitting an enquiry here and having someone follow up saved me hours of hassle.",
      author: "Arjun Patel",
      role: "Patient, Delhi"
    }
  ]

  const [activeIndex, setActiveIndex] = useState(0)

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        
        {/* Dark green grid container */}
        <div className="bg-[#0078a3] border border-[#0a5a75] rounded-3xl p-8 md:p-14 hover:shadow-[0_16px_40px_rgba(34,56,46,0.25)] transition-all duration-500 relative overflow-hidden testimonial-container">
          
          {/* subtle decoration lights */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#e5a93b]/5 blur-[100px] pointer-events-none"></div>
          
          {/* Header Row */}
          <div className="flex items-center justify-between pb-6 relative z-10">
            <h1 className="text-[#f4f8fa] text-lg md:text-xl font-bold tracking-[0.12em]">
              Testimonials
            </h1>
            
            {/* Nav Arrows */}
            <div className="flex items-center gap-3">
              <button 
                onClick={prevSlide}
                aria-label="Previous Testimonial"
                className="w-10 h-10 rounded-full border border-[#0a5a75] flex items-center justify-center text-[#D1DDD3]/60 hover:text-[#f4f8fa] hover:border-[#f4f8fa] transition-all duration-300 cursor-pointer active:scale-95"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button 
                onClick={nextSlide}
                aria-label="Next Testimonial"
                className="w-10 h-10 rounded-full border border-[#0a5a75] flex items-center justify-center text-[#D1DDD3]/60 hover:text-[#f4f8fa] hover:border-[#f4f8fa] transition-all duration-300 cursor-pointer active:scale-95"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
          
          {/* Divider */}
          <div className="border-t border-[#0a5a75]/40 mb-10 md:mb-14 relative z-10" />
          
          {/* Content Block */}
          <div className="relative z-10 min-h-[160px] md:min-h-[140px]">
            {/* Animating container keyed by activeIndex to re-trigger transition */}
            <div 
              key={activeIndex} 
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start animate-fade-in-slide"
            >
              {/* Quote Mark Column */}
              <div className="col-span-12 md:col-span-2">
                <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-12 h-12 md:w-16 md:h-16 text-[#7dd3fc]/20 select-none">
                  {/* Left quote */}
                  <path d="M12 48 L28 16 H36 L20 48 Z" />
                  {/* Right quote */}
                  <path d="M28 48 L44 16 H52 L36 48 Z" />
                </svg>
              </div>
              
              {/* Text & Author Column */}
              <div className="col-span-12 md:col-span-10 space-y-6 md:space-y-8">
                <p className="text-xl md:text-[28px] font-medium tracking-tight text-white/95 leading-normal md:leading-[1.4] max-w-[42ch] md:max-w-[36ch] lg:max-w-[40ch]">
                  {testimonials[activeIndex].quote}
                </p>
                <div className="space-y-1">
                  <h4 className="text-[#f4f8fa] text-xs md:text-sm font-bold uppercase tracking-[0.1em]">
                    {testimonials[activeIndex].author}
                  </h4>
                  <p className="text-[#7dd3fc]/70 text-[10px] md:text-xs font-semibold">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Scope-specific premium grid styles & animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        .testimonial-container {
          background-image: 
            linear-gradient(to right, rgba(45, 74, 61, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(45, 74, 61, 0.3) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-slide {
          animation: slideInUp 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </section>
  )
}