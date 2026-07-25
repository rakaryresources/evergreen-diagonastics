import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About Us | Evergreen Diagnostic & Polyclinic",
  description: "Learn about Evergreen Diagnostic & Polyclinic - our mission, how the enquiry platform works, and why we connect patients with doctors and labs differently.",
}

const values = [
  {
    title: "Patient-First Approach",
    description: "Every feature we build starts with the question: does this make healthcare more accessible? We prioritise clarity, convenience, and compassion in every interaction.",
  },
  {
    title: "Transparency",
    description: "Doctor fees, test prices, and availability are shown upfront. There are no hidden charges - what you see is what you pay, directly to the provider.",
  },
  {
    title: "Trust & Reliability",
    description: "We partner with verified doctors and accredited laboratories. Each enquiry is personally reviewed by our team to ensure accuracy before confirmation.",
  },
  {
    title: "Simplicity",
    description: "Browse, enquire, and let us handle the rest. Our platform is designed to remove friction from healthcare access without sacrificing quality or safety.",
  },
]

const milestones = [
  { year: "2024", label: "Platform founded with a vision to simplify diagnostic access" },
  { year: "2025", label: "Launched doctor and lab test directories with enquiry management" },
  { year: "2026", label: "Expanded to multiple cities, partnered with hospitals and diagnostic chains" },
]

const approachSteps = [
  { step: "01", label: "Browse", desc: "Explore verified doctors and accredited labs" },
  { step: "02", label: "Enquire", desc: "Submit your details and preferences" },
  { step: "03", label: "We Call You", desc: "Our team reviews and calls to confirm" },
  { step: "04", label: "Visit", desc: "Attend your confirmed appointment" },
]

export default function AboutPage() {
  return (
    <div className="text-[#0078a3] font-sans relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[5%] left-[-10%] w-[700px] h-[700px] rounded-full bg-[#0078a3]/[0.05] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#e5a93b]/[0.03] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#0ea5e9]/[0.04] blur-[130px] pointer-events-none -z-10" />

      {/* Hero */}
      <section className="relative px-6 pt-28 pb-16 md:px-8 md:pt-36 md:pb-20 mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center gap-5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#e0f2fe] border border-[#bae6fd] text-[#0078a3] text-[10px] font-bold tracking-wider uppercase">
            About Us
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0078a3] leading-tight max-w-[18ch]">
            Connecting You to the Right Care
          </h1>
          <p className="text-sm md:text-base text-[#4B6A73] leading-relaxed max-w-[65ch]">
            Evergreen Diagnostic & Polyclinic is an enquiry-based platform that helps patients find and connect with doctors and diagnostic laboratories. We don't process bookings directly - instead, we receive your enquiry, review it, and our team calls you back to confirm everything.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-white/70 border-y border-[#e2ecf0]/60">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y divide-[#e2ecf0] md:divide-y-0 md:divide-x divide-[#e2ecf0]">
            {[
              { value: "50+", label: "Partner Labs" },
              { value: "200+", label: "Verified Doctors" },
              { value: "5K+", label: "Enquiries Resolved" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col items-center justify-center py-8 md:py-10">
                <span className="text-3xl md:text-4xl font-bold text-[#0078a3] tracking-tight">{stat.value}</span>
                <span className="text-xs text-[#4B6A73] font-medium mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story + Approach */}
      <section className="relative px-6 py-16 md:px-8 md:py-24 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f8fa] border border-[#e2ecf0] text-[#4B6A73] text-[10px] font-bold tracking-wider uppercase mb-3">
                Our Story
              </span>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0078a3]">
                Why We Built Evergreen Diagnostic & Polyclinic
              </h2>
            </div>
            <div className="flex flex-col gap-4 text-sm text-[#4B6A73] leading-relaxed">
              <p>
                Healthcare access in India can be fragmented and overwhelming. Patients often struggle to find the right doctor, understand pricing, or navigate appointment scheduling. Laboratories and clinics, on the other hand, spend significant time on administrative follow-ups.
              </p>
              <p>
                Evergreen Diagnostic & Polyclinic was built to bridge this gap - not by replacing the human touch with an automated booking engine, but by creating a thoughtful enquiry platform that connects patients with providers through real human coordination.
              </p>
              <p>
                When you submit an enquiry on our platform, it reaches our admin team. We personally review it, coordinate with the doctor or lab on your behalf, and call you back to confirm. This ensures that every appointment is accurate, every price is clear, and every patient feels supported.
              </p>
            </div>
          </div>
          <div className="bg-white border border-[#e2ecf0] rounded-2xl p-6 md:p-8 soft-card">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0078a3]">
                How It Works
              </span>
            </div>
            <div className="flex flex-col gap-0">
              {approachSteps.map((item, idx) => (
                <div key={item.step}>
                  <div className="flex items-start gap-4 py-4">
                    <span className="shrink-0 flex items-center justify-center size-8 rounded-lg bg-[#e0f2fe] text-[#0078a3] text-xs font-bold">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0078a3]">{item.label}</p>
                      <p className="text-xs text-[#8AA4AE]">{item.desc}</p>
                    </div>
                  </div>
                  {idx < approachSteps.length - 1 && (
                    <div className="ml-4 h-4 w-px bg-[#e2ecf0]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white/70 border-y border-[#e2ecf0]/60">
        <div className="relative px-6 py-16 md:px-8 md:py-24 mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f8fa] border border-[#e2ecf0] text-[#4B6A73] text-[10px] font-bold tracking-wider uppercase mb-3">
              Our Values
            </span>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0078a3] mb-2">
              What We Stand For
            </h2>
            <p className="text-sm text-[#4B6A73] max-w-[55ch] mx-auto">
              These principles guide every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-[#e2ecf0] bg-white p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 soft-card hover:soft-card-lg group"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-9 rounded-full bg-[#e0f2fe] flex items-center justify-center shrink-0 group-hover:bg-[#bae6fd] transition-colors duration-300">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#0078a3]">
                      <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M8 4.5v4.5M8 12h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0078a3]">{v.title}</h3>
                </div>
                <p className="text-xs text-[#4B6A73] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="relative px-6 py-16 md:px-8 md:py-24 mx-auto max-w-3xl">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f4f8fa] border border-[#e2ecf0] text-[#4B6A73] text-[10px] font-bold tracking-wider uppercase mb-3">
            Timeline
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#0078a3]">
            Our Journey
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-[#e2ecf0] -translate-x-1/2" />
          <div className="flex flex-col gap-8">
            {milestones.map((m, i) => (
              <div key={i} className={`relative flex flex-col md:flex-row items-start gap-5 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-6 md:left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-[#0078a3] bg-white z-10 mt-1" />
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-8">
                  <div className="bg-white border border-[#e2ecf0] rounded-xl p-5 soft-card hover:soft-card-lg transition-all duration-300 hover:-translate-y-0.5">
                    <span className="text-[#0078a3] text-xs font-bold">{m.year}</span>
                    <p className="text-sm text-[#4B6A73] mt-1">{m.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 pb-16 md:pb-24 mx-auto max-w-5xl">
        <div className="bg-[#0078a3] border border-[#0a5a75] rounded-3xl p-8 md:p-14 hover:shadow-[0_16px_40px_rgba(0,50,70,0.25)] transition-all duration-500 relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-sky-500/10 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#e5a93b]/5 blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-white mb-2">
                Ready to get started?
              </h2>
              <p className="text-sm text-[#D1E0E3] leading-relaxed max-w-[50ch]">
                Browse our doctors and lab tests, send us an enquiry, and we'll take it from there.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center rounded-full bg-[#e0f2fe] hover:bg-[#bae6fd] text-[#005c73] font-semibold text-sm px-8 py-3 transition-colors duration-200"
              >
                Find a Doctor
              </Link>
              <Link
                href="/lab-tests"
                className="inline-flex items-center justify-center rounded-full border border-[#f4f8fa]/30 hover:border-[#f4f8fa] hover:bg-white/5 text-white font-semibold text-sm px-8 py-3 transition-all duration-200"
              >
                View Lab Tests
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom spacing */}
      <div className="h-8 md:h-12" />
    </div>
  )
}
