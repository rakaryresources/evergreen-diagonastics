"use client"

import { useState } from "react"
import { Check } from "@/components/ui/icons"

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annually">("monthly")
  const isAnnually = billingPeriod === "annually"

  const plans = [
    {
      key: "basic",
      title: "Basic",
      desc: "Start your health journey at no cost.",
      price: "Free",
      period: "",
      features: [
        "Browse doctors & lab tests",
        "Submit unlimited enquiries",
        "Standard callback within 24–48 hrs",
        "Access health tips & articles",
        "Email support",
      ],
      cta: "Start for Free",
      ctaHref: "/doctors",
      featured: false,
    },
    {
      key: "health-pass",
      title: "Health Pass",
      desc: "Priority care with real savings on diagnostics.",
      priceMonthly: "₹299",
      priceAnnual: "₹2,999",
      period: "/ month",
      savings: "Save ₹589 yearly",
      features: [
        "Everything in Basic",
        "Priority callback within 4 hours",
        "15% off all lab tests & packages",
        "1 free basic health checkup / year",
        "Dedicated WhatsApp support",
        "Priority doctor appointment slots",
      ],
      cta: "Get Health Pass",
      ctaHref: "/contact",
      featured: true,
    },
    {
      key: "family-care",
      title: "Family Care",
      desc: "Complete coverage for you and your loved ones.",
      priceMonthly: "₹799",
      priceAnnual: "₹7,999",
      period: "/ month",
      savings: "Save ₹1,589 yearly",
      features: [
        "Everything in Health Pass",
        "Covers up to 4 family members",
        "25% off all lab tests & packages",
        "Free home sample collection",
        "2 free comprehensive checkups / year",
        "Unlimited priority enquiries",
        "Personal health concierge",
      ],
      cta: "Get Family Care",
      ctaHref: "/contact",
      featured: false,
    },
  ]

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8 space-y-12">
        {/* Title and Subtitle */}
        <div className="text-center space-y-4 max-w-[600px] mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-neutral-900 tracking-tight leading-tight">
            Care plans that fit your life
          </h2>
          <p className="text-sm text-neutral-500 leading-relaxed">
            Choose a membership that matches your health needs. From free browsing to full family coverage - better care, real savings.
          </p>
        </div>

        {/* Billing Period Switcher */}
        <div className="flex items-center justify-center gap-6">
          <div className="flex bg-[#e2ecf0]/70 p-1 rounded-full border border-[#e2ecf0]/60 select-none">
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
              <span className="bg-[#e0f2fe] text-[#0284c7] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border border-[#bae6fd]">
                Save more
              </span>
            </button>
          </div>
        </div>

        {/* 3-Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const isFree = plan.price === "Free"
            const displayPrice = isFree
              ? "Free"
              : isAnnually
                ? plan.priceAnnual
                : plan.priceMonthly

            return (
              <div
                key={plan.key}
                className={`relative rounded-3xl p-8 md:p-10 flex flex-col justify-between transition-all duration-500 ${
                  plan.featured
                    ? "bg-[#0078a3] border border-[#0a5a75]/60 shadow-[0_20px_50px_rgba(0,50,70,0.12)] hover:shadow-[0_24px_60px_rgba(0,50,70,0.18)] lg:scale-[1.03] lg:-translate-y-2 z-10"
                    : "bg-[#f4f8fa] border border-[#e2ecf0] hover:shadow-[0_12px_32px_rgba(0,0,0,0.03)] hover:border-[#e2ecf0]/80"
                }`}
              >
                {/* Featured Badge */}
                {plan.featured && (
                  <div className="absolute -top-3.5 left-8 bg-[#e0f2fe] text-[#005c73] border border-[#bae6fd] text-[9px] uppercase font-bold tracking-widest px-3.5 py-1 rounded-full shadow-sm">
                    Most Popular
                  </div>
                )}

                <div className="space-y-6">
                  {/* Header */}
                  <div className="space-y-1.5">
                    <span
                      className={`text-lg font-bold ${
                        plan.featured ? "text-white" : "text-neutral-900"
                      }`}
                    >
                      {plan.title}
                    </span>
                    <p
                      className={`text-xs font-normal leading-relaxed max-w-[30ch] ${
                        plan.featured ? "text-[#D1E0E3]/80" : "text-neutral-400"
                      }`}
                    >
                      {plan.desc}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="py-2">
                    <div className="flex items-baseline gap-1 flex-wrap">
                      <span
                        className={`text-4xl md:text-5xl font-extrabold tracking-tight ${
                          plan.featured ? "text-white" : "text-neutral-900"
                        }`}
                      >
                        {displayPrice}
                      </span>
                      {!isFree && (
                        <span
                          className={`text-xs font-medium ${
                            plan.featured ? "text-[#D1E0E3]/80" : "text-neutral-400"
                          }`}
                        >
                          {plan.period}
                        </span>
                      )}
                    </div>
                    {!isFree && isAnnually && plan.savings && (
                      <p
                        className={`text-[10px] font-medium mt-1.5 ${
                          plan.featured ? "text-[#7dd3fc]" : "text-[#0078a3]"
                        }`}
                      >
                        {plan.savings}
                      </p>
                    )}
                  </div>

                  {/* Divider */}
                  <div
                    className={`border-t ${
                      plan.featured ? "border-[#0a5a75]/60" : "border-[#e2ecf0]/60"
                    }`}
                  />

                  {/* Features */}
                  <div className="space-y-4">
                    <p
                      className={`text-[10px] font-bold tracking-wider uppercase ${
                        plan.featured ? "text-[#7dd3fc]/80" : "text-neutral-400"
                      }`}
                    >
                      {plan.key === "basic" ? "Included:" : `Everything in ${plan.key === "family-care" ? "Health Pass" : "Basic"}, plus:`}
                    </p>
                    <ul className="space-y-3.5">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check
                            className={`size-4 shrink-0 mt-0.5 ${
                              plan.featured ? "text-[#7dd3fc]" : "text-[#0078a3]"
                            }`}
                            strokeWidth={3}
                          />
                          <span
                            className={`text-xs leading-normal font-medium ${
                              plan.featured
                                ? "text-[#D1E0E3]/90"
                                : "text-neutral-600"
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div className="pt-8">
                  <a
                    href={plan.ctaHref}
                    className={`block text-center py-3.5 rounded-full font-bold text-xs transition-all duration-300 cursor-pointer ${
                      plan.featured
                        ? "bg-white hover:bg-white/90 text-[#0078a3] shadow-md"
                        : "bg-[#0078a3] hover:bg-[#0a5a75] text-white shadow-sm"
                    }`}
                  >
                    {plan.cta}
                  </a>
                  {!isFree && (
                    <p
                      className={`text-center text-[10px] mt-3 ${
                        plan.featured ? "text-[#D1E0E3]/50" : "text-neutral-400"
                      }`}
                    >
                      Contact us to activate your subscription
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
