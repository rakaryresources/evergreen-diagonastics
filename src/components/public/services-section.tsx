"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, X, Phone, Mail, User } from "@/components/ui/icons"
import { toast } from "sonner"

// Color-coded medical star/asterisk SVG component
function MedicalAsteriskIcon({ colorClass, size = 44 }: { colorClass: string; size?: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="transition-all duration-500 ease-out group-hover:rotate-90 group-hover:scale-110"
    >
      <g className={colorClass}>
        <rect x="42" y="10" width="16" height="80" rx="8" fill="currentColor" />
        <rect x="42" y="10" width="16" height="80" rx="8" fill="currentColor" transform="rotate(60 50 50)" />
        <rect x="42" y="10" width="16" height="80" rx="8" fill="currentColor" transform="rotate(120 50 50)" />
        <circle cx="50" cy="50" r="16" fill="currentColor" />
      </g>
    </svg>
  )
}

export function ServicesSection() {
  const [medicineModalOpen, setMedicineModalOpen] = useState(false)
  const [inquirySubmitted, setInquirySubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone || !formData.email) {
      toast.error("Please fill in all required fields.")
      return
    }
    
    setSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setInquirySubmitted(true)
      toast.success("Medicine inquiry submitted successfully!")
    } catch {
      toast.error("Failed to submit inquiry. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setFormData({ name: "", phone: "", email: "", message: "" })
    setInquirySubmitted(false)
    setMedicineModalOpen(false)
  }

  const services = [
    {
      title: "Clinics",
      color: "text-sky-600",
      bgLight: "bg-sky-50",
      bgGlow: "bg-sky-500/5",
      borderColor: "border-sky-500",
      pillBg: "bg-sky-50",
      pillBorder: "border-sky-100",
      pillText: "text-sky-700",
      linkColor: "text-sky-700",
      linkHover: "group-hover:text-sky-900",
      glowColor: "group-hover:shadow-[0_20px_60px_rgba(2,132,199,0.18)] group-hover:border-sky-400/40",
      topBar: "bg-sky-500",
      desc: "Visit our state-of-the-art physical medical centers equipped with modern diagnostic facilities.",
      pills: ["CT Scan", "X-Ray", "Ultrasound"],
      actionLabel: "Find a Clinic",
      href: "/clinics",
      isModal: false,
    },
    {
      title: "Diagnostics",
      color: "text-orange-500",
      bgLight: "bg-orange-50",
      bgGlow: "bg-orange-500/5",
      borderColor: "border-orange-500",
      pillBg: "bg-orange-50",
      pillBorder: "border-orange-100",
      pillText: "text-orange-700",
      linkColor: "text-orange-700",
      linkHover: "group-hover:text-orange-900",
      glowColor: "group-hover:shadow-[0_20px_60px_rgba(249,115,22,0.18)] group-hover:border-orange-400/40",
      topBar: "bg-orange-500",
      desc: "Book routine or advanced laboratory tests with the convenience of home sample collection.",
      pills: ["Lab Test", "Add to Cart", "Home Collection"],
      actionLabel: "Browse Catalog",
      href: "/tests",
      isModal: false,
    },
    {
      title: "Doctors",
      color: "text-pink-500",
      bgLight: "bg-pink-50",
      bgGlow: "bg-pink-500/5",
      borderColor: "border-pink-500",
      pillBg: "bg-pink-50",
      pillBorder: "border-pink-100",
      pillText: "text-pink-700",
      linkColor: "text-pink-700",
      linkHover: "group-hover:text-pink-900",
      glowColor: "group-hover:shadow-[0_20px_60px_rgba(236,72,153,0.18)] group-hover:border-pink-400/40",
      topBar: "bg-pink-500",
      desc: "Connect with certified medical specialists from leading hospitals for expert second opinions.",
      pills: ["Expert Consultation", "Book Appointment", "Second Opinion"],
      actionLabel: "Find Doctor",
      href: "/doctors",
      isModal: false,
    },
    {
      title: "Medicine",
      color: "text-green-500",
      bgLight: "bg-green-50",
      bgGlow: "bg-green-500/5",
      borderColor: "border-green-500",
      pillBg: "bg-green-50",
      pillBorder: "border-green-100",
      pillText: "text-green-700",
      linkColor: "text-green-700",
      linkHover: "group-hover:text-green-900",
      glowColor: "group-hover:shadow-[0_20px_60px_rgba(34,197,94,0.18)] group-hover:border-green-400/40",
      topBar: "bg-green-500",
      desc: "Submit your prescription or list of required medicines to our pharmacy team for swift checkout support.",
      pills: ["Upload Rx", "Query Pharmacy", "Home Delivery"],
      actionLabel: "Submit Query",
      href: "#",
      isModal: true,
    },
  ]

  return (
    <section id="services" className="py-20 md:py-24 relative overflow-hidden bg-white/40">
      {/* Light decorative gradient backing */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f8fa]/50 via-white to-[#f4f8fa]/30 -z-10" />

      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-bold tracking-wider uppercase mb-4">
            Services Hub
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight max-w-xl leading-tight">
            Integrated Healthcare Offerings
          </h2>
          <p className="text-sm text-slate-500 mt-3 max-w-lg">
            Access certified clinical support, quick diagnostics, professional consultations, and pharmacy assistance all in one place.
          </p>
        </div>

        {/* Services Grid — Premium Color-Coordinated Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc) => {
            const content = (
              <div className="flex flex-col justify-between h-full w-full relative z-10">
                <div>
                  {/* Medical Star Icon */}
                  <div className="mb-6 flex justify-start">
                    <MedicalAsteriskIcon colorClass={svc.color} />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 leading-relaxed mb-6">
                    {svc.desc}
                  </p>
                </div>

                <div>
                  {/* Pills List — Colored per category */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {svc.pills.map((pill, idx) => (
                      <span 
                        key={idx} 
                        className={`text-[10px] font-semibold px-2.5 py-1 rounded-md border ${svc.pillBg} ${svc.pillBorder} ${svc.pillText}`}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  {/* Action Link / Button styling — Colored per category */}
                  <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${svc.linkColor} ${svc.linkHover} transition-colors`}>
                    {svc.actionLabel}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </div>
            )

            const cardBaseClasses = `group relative text-left bg-[#f8fafc] border border-[#e2ecf0]/60 rounded-3xl p-6 md:p-8 transition-all duration-500 hover:-translate-y-2 soft-card hover:soft-card-lg active:soft-inset active:translate-y-0 overflow-hidden ${svc.glowColor}`

            if (svc.isModal) {
              return (
                <button
                  key={svc.title}
                  type="button"
                  onClick={() => setMedicineModalOpen(true)}
                  className={`${cardBaseClasses} cursor-pointer w-full`}
                >
                  {/* Colored top accent bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1 ${svc.topBar}`} />
                  {/* Subtle hover gradient background */}
                  <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${svc.bgGlow}`} />
                  {content}
                </button>
              )
            }

            return (
              <Link
                key={svc.title}
                href={svc.href}
                className={cardBaseClasses}
              >
                {/* Colored top accent bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${svc.topBar}`} />
                {/* Subtle hover gradient background */}
                <div className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${svc.bgGlow}`} />
                {content}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Interactive Medicine Query Modal */}
      {medicineModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop blur overlay */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300"
            onClick={resetForm}
          />
          
          {/* Dialog Body */}
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 animate-in fade-in-50 zoom-in-95 duration-200">
            {/* Header branding band */}
            <div className="h-1.5 w-full bg-green-500" />
            
            {/* Close button */}
            <button 
              onClick={resetForm}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors rounded-full p-1.5 hover:bg-slate-50"
            >
              <X size={18} />
            </button>

            {/* Content area */}
            <div className="p-6 md:p-8">
              {!inquirySubmitted ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <MedicalAsteriskIcon colorClass="text-green-500" size={32} />
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-none">Medicine Inquiry</h3>
                      <p className="text-xs text-slate-400 mt-1">Submit your prescription list to our pharmacy.</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                    {/* Full Name */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500/20 outline-none transition-all"
                          placeholder="e.g. Rahul Sharma"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500/20 outline-none transition-all"
                          placeholder="e.g. +91 9876543210"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full h-10 pl-10 pr-4 rounded-xl border border-slate-200 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500/20 outline-none transition-all"
                          placeholder="e.g. name@example.com"
                        />
                      </div>
                    </div>

                    {/* Prescription Details / Query */}
                    <div className="space-y-1">
                      <label htmlFor="message" className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                        Prescription details / Medicine list
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full p-3.5 rounded-xl border border-slate-200 text-sm focus:border-green-500 focus:ring-1 focus:ring-green-500/20 outline-none transition-all resize-none"
                        placeholder="Type medicine names or describe prescription requirements..."
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-11 bg-green-500 hover:bg-green-600 active:scale-[0.98] text-white font-semibold rounded-xl text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:bg-green-400 disabled:cursor-not-allowed"
                    >
                      {submitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        "Submit Query"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6 flex flex-col items-center">
                  <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mb-4 text-green-500">
                    <Check size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Inquiry Submitted!</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-[28ch] mx-auto leading-relaxed">
                    We have received your medicine query. Our pharmacy coordinator will contact you shortly via call/WhatsApp.
                  </p>
                  <button
                    onClick={resetForm}
                    className="mt-6 px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
