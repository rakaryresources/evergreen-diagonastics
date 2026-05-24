"use client"

import { useState } from "react"
import { Check } from "@/components/ui/icons"

export function Pricing() {
  const [billingType, setBillingType] = useState<"individual" | "enterprise">("individual")
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly")

  // Pricing Data structures
  const plans = {
    individual: {
      free: {
        title: "Free",
        desc: "Get started with essential features at no cost",
        price: "₹0",
        features: [
          "10 free monthly bookings",
          "Unlock core scheduling platform",
          "Build elegant Web and Mobile profiles",
          "Access basic diagnostic catalog",
          "One-click patient notifications"
        ],
        ctaText: "Try Evergreen",
        ctaHref: "#"
      },
      standard: {
        title: "Standard",
        desc: "Perfect for growing clinics",
        priceMonthly: "₹499",
        priceAnnual: "₹399",
        originalPrice: "₹1,649",
        tag: "1st month offer",
        features: [
          "Manage phlebotomist schedules",
          "Private clinic dashboard",
          "100 bookings per month",
          "Purchase extra credits as needed",
          "WhatsApp & SMS integration",
          "Export reports to PDF"
        ],
        ctaText: "Try Evergreen",
        ctaHref: "#"
      },
      pro: {
        title: "Pro",
        desc: "Built for serious clinics and labs",
        priceMonthly: "₹13,849",
        priceAnnual: "₹11,079",
        features: [
          "Unlimited bookings & reports",
          "Advanced specimen TAT tracking",
          "System alerts custom template",
          "Create customized patient portals",
          "High-performance processing dashboard",
          "750 premium WhatsApp alerts",
          "Priority patient support"
        ],
        ctaText: "Try Evergreen",
        ctaHref: "#"
      }
    },
    enterprise: {
      free: {
        title: "Standard Practice",
        desc: "Optimized for group medical practices",
        price: "₹4,999",
        features: [
          "Up to 5 clinic locations",
          "500 monthly bookings per clinic",
          "Central administrator dashboard",
          "Advanced TAT analytics",
          "Custom branding on reports",
          "Standard HL7 integration support"
        ],
        ctaText: "Start Free Trial",
        ctaHref: "#"
      },
      standard: {
        title: "Pro Health Network",
        desc: "For multi-specialty regional laboratory chains",
        priceMonthly: "₹24,999",
        priceAnnual: "₹19,999",
        originalPrice: "₹34,999",
        tag: "Network Launch Offer",
        features: [
          "Up to 25 clinic locations",
          "Unlimited monthly bookings",
          "Central billing & dispatch dashboard",
          "Auto-specimen routing to nearest lab",
          "Custom SMS/WhatsApp sender IDs",
          "Advanced HL7 & FHIR integration",
          "Dedicated account manager"
        ],
        ctaText: "Start Free Trial",
        ctaHref: "#"
      },
      pro: {
        title: "Custom Solutions",
        desc: "Tailored services for major hospital networks",
        priceMonthly: "Custom",
        priceAnnual: "Custom",
        features: [
          "Unlimited clinic locations",
          "Full hospital network integration (EMR)",
          "Custom software white-labeling",
          "On-premise / private cloud hosting support",
          "Custom legal, security & uptime SLAs",
          "Dedicated solutions engineer",
          "24/7/365 dedicated developer hotline"
        ],
        ctaText: "Contact Sales",
        ctaHref: "#"
      }
    }
  }

  const currentPlans = plans[billingType]
  const isAnnually = billingPeriod === "annually"

  const getAnnualBilledAmount = (planKey: "standard" | "pro") => {
    if (billingType === "individual") {
      return planKey === "standard" ? "₹4,788" : "₹1,32,948"
    } else {
      return planKey === "standard" ? "₹2,39,988" : ""
    }
  }

  return (
    <section className="bg-white py-20 md:py-28 ">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8 space-y-12">
        
        {/* Title and Subtitle */}
        <div className="text-center space-y-4 max-w-[600px] mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight leading-tight">
            Transparent pricing for every builder
          </h2>
          <p className="text-sm text-neutral-500 leading-relaxed">
            Choose the plan that fits your building ambitions. From weekend projects to enterprise applications, we&apos;ve got you covered.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Individual vs Enterprise Tab Switcher */}
          <div className="flex bg-[#F0EDE8]/70 p-1 rounded-full border border-[#EBE7E0]/60">
            <button
              onClick={() => setBillingType("individual")}
              className={`px-7 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                billingType === "individual"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              Individual
            </button>
            <button
              onClick={() => setBillingType("enterprise")}
              className={`px-7 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                billingType === "enterprise"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              Enterprise
            </button>
          </div>

          {/* Global Billing Period Switcher */}
          <div className="flex bg-[#F0EDE8]/70 p-1 rounded-full border border-[#EBE7E0]/60 select-none">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                billingPeriod === "monthly"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("annually")}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer flex items-center gap-2 ${
                billingPeriod === "annually"
                  ? "bg-white text-neutral-900 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              Annually
              <span className="bg-[#E2F7EB] text-[#059669] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-[#d5f4e1]">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3-Card Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8 items-stretch">
          
          {/* Card 1: Free / Standard Practice */}
          <div className="bg-[#FAF8F5] border border-[#E3DFD5] rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:border-[#D4D0C5] transition-all duration-500 min-h-[580px] lg:min-h-[620px]">
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-neutral-900">
                  {currentPlans.free.title}
                </span>
                <p className="text-xs text-neutral-400 font-normal leading-relaxed max-w-[28ch]">
                  {currentPlans.free.desc}
                </p>
              </div>
              
              {/* Price */}
              <div className="py-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
                    {currentPlans.free.price}
                  </span>
                  <span className="text-xs text-neutral-400 font-medium">/ month</span>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-[#E3DFD5]/60" />

              {/* Features List */}
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  Included Features:
                </p>
                <ul className="space-y-3.5">
                  {currentPlans.free.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="size-4 text-[#527E53] shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-xs text-neutral-600 leading-normal font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a 
                href={currentPlans.free.ctaHref}
                className="block text-center py-3.5 rounded-full bg-[#22382E] hover:bg-[#1a2c24] text-white transition-all duration-300 font-bold text-xs shadow-sm cursor-pointer"
              >
                {currentPlans.free.ctaText}
              </a>
            </div>
          </div>

          {/* Card 2: Standard / Pro Health Network (Featured Card) */}
          <div className="bg-[#22382E] border border-[#2D4A3D]/60 rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(34,56,46,0.12)] hover:shadow-[0_24px_60px_rgba(34,56,46,0.18)] transition-all duration-500 lg:scale-[1.03] lg:-translate-y-2 z-10 relative min-h-[580px] lg:min-h-[620px]">
            {/* Most Popular Floating Badge */}
            <div className="absolute -top-3.5 left-8 bg-[#E2F7EB] text-[#0A3A2E] border border-[#d5f4e1] text-[9px] uppercase font-bold tracking-widest px-3.5 py-1 rounded-full shadow-sm">
              Most Popular
            </div>

            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-white">
                  {currentPlans.standard.title}
                </span>
                <p className="text-xs text-[#D1DDD3]/80 font-normal leading-relaxed max-w-[28ch]">
                  {currentPlans.standard.desc}
                </p>
              </div>
              
              {/* Price with Discount */}
              <div className="py-2">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                      {isAnnually ? currentPlans.standard.priceAnnual : currentPlans.standard.priceMonthly}
                    </span>
                    <span className="text-xs text-[#D1DDD3]/80 font-medium">/ month</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {currentPlans.standard.originalPrice && (
                      <span className="text-xs text-[#D1DDD3]/60 line-through">
                        {currentPlans.standard.originalPrice}
                      </span>
                    )}

                    {currentPlans.standard.tag && (
                      <span className="bg-[#FAF8F5]/10 text-[#A9DFBF] text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#FAF8F5]/10">
                        {currentPlans.standard.tag}
                      </span>
                    )}
                  </div>
                </div>
                {isAnnually && (
                  <p className="text-[10px] text-[#A9DFBF] font-medium mt-1.5">
                    Billed annually ({getAnnualBilledAmount("standard")}/yr)
                  </p>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-[#2D4A3D]/60" />

              {/* Features List */}
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-[#A9DFBF]/80 tracking-wider uppercase">
                  Everything in {billingType === "individual" ? "Free" : "Standard Practice"}, plus:
                </p>
                <ul className="space-y-3.5">
                  {currentPlans.standard.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="size-4 text-[#A9DFBF] shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-xs text-[#D1DDD3]/90 leading-normal font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a 
                href={currentPlans.standard.ctaHref}
                className="block text-center py-3.5 rounded-full bg-[#FAF8F5] hover:bg-[#FAF8F5]/90 text-[#22382E] transition-all duration-300 font-bold text-xs shadow-md cursor-pointer"
              >
                {currentPlans.standard.ctaText}
              </a>
            </div>
          </div>

          {/* Card 3: Pro / Custom */}
          <div className="bg-[#FAF8F5] border border-[#E3DFD5] rounded-3xl p-8 md:p-10 flex flex-col justify-between hover:shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:border-[#D4D0C5] transition-all duration-500 min-h-[580px] lg:min-h-[620px]">
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-1.5">
                <span className="text-lg font-bold text-neutral-900">
                  {currentPlans.pro.title}
                </span>
                <p className="text-xs text-neutral-400 font-normal leading-relaxed max-w-[28ch]">
                  {currentPlans.pro.desc}
                </p>
              </div>
              
              {/* Price */}
              <div className="py-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight">
                    {currentPlans.pro.priceMonthly === "Custom" 
                      ? "Custom" 
                      : (isAnnually ? currentPlans.pro.priceAnnual : currentPlans.pro.priceMonthly)
                    }
                  </span>
                  {currentPlans.pro.priceMonthly !== "Custom" && (
                    <span className="text-xs text-neutral-400 font-medium">/ month</span>
                  )}
                </div>
                {isAnnually && currentPlans.pro.priceMonthly !== "Custom" && (
                  <p className="text-[10px] text-neutral-400 font-medium mt-1.5">
                    Billed annually ({getAnnualBilledAmount("pro")}/yr)
                  </p>
                )}
              </div>

              {/* Divider */}
              <div className="border-t border-[#E3DFD5]/60" />

              {/* Features List */}
              <div className="space-y-4">
                <p className="text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  Everything in {billingType === "individual" ? "Standard" : "Pro Health Network"}, plus:
                </p>
                <ul className="space-y-3.5">
                  {currentPlans.pro.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="size-4 text-[#527E53] shrink-0 mt-0.5" strokeWidth={3} />
                      <span className="text-xs text-neutral-600 leading-normal font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a 
                href={currentPlans.pro.ctaHref}
                className="block text-center py-3.5 rounded-full bg-[#22382E] hover:bg-[#1a2c24] text-white transition-all duration-300 font-bold text-xs shadow-sm cursor-pointer"
              >
                {currentPlans.pro.ctaText}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
