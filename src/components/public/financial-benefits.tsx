"use client"

import Link from "next/link"
import { ArrowRight } from "@/components/ui/icons"

export function FinancialBenefits() {
  const benefits = [
    {
      stat: "<1%",
      title: "Processing Fees",
      desc: "By utilizing cost-effective network solutions, you pay a fraction of the usual fees when patients opt for your branded payment option.",
      linkText: "Learn how we reduce fees",
      href: "#"
    },
    {
      stat: "+25%",
      title: "Patient Lifetime Value",
      desc: "Branded payments drive larger transaction amounts and encourage repeat visits, leading to an impressive 25% boost in patient lifetime value.",
      linkText: "Learn how we increase LTV",
      href: "#"
    },
    {
      stat: "$$$",
      title: "Revenue Share",
      desc: "Enterprise partners receive quarterly checks from their payment networks. Join us and explore how you can benefit from revenue sharing.",
      linkText: "Learn how revenue share works",
      href: "#"
    }
  ]

  return (
    <section className="bg-white pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        <div className="bg-[#22382E] border border-[#2D4A3D] rounded-3xl p-8 md:p-14 hover:shadow-[0_16px_40px_rgba(34,56,46,0.25)] transition-all duration-500 relative overflow-hidden">
          {/* Subtle decorative glowing lights */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#C4F853]/5 blur-[100px] pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y divide-[#2D4A3D]/40 md:divide-y-0 md:divide-x divide-[#2D4A3D]/40 relative z-10">
            {benefits.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col justify-between group ${
                  idx === 0 ? "pb-8 md:pb-0 md:pr-12" :
                  idx === 1 ? "py-8 md:py-0 md:px-12" :
                  "pt-8 md:pt-0 md:pl-12"
                }`}
              >
                <div className="space-y-4">
                  <div className="text-4xl md:text-5xl font-extrabold text-[#A9DFBF] tracking-tight group-hover:scale-105 origin-left transition-transform duration-300">
                    {item.stat}
                  </div>
                  <h3 className="text-base font-bold text-[#FAF8F5] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#D1DDD3]/85 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6">
                  <Link href={item.href} className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A9DFBF] hover:text-white transition-colors duration-300">
                    {item.linkText} <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
