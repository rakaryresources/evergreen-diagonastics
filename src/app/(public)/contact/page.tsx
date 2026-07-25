import type { Metadata } from "next"
import Link from "next/link"
import { Mail, Phone, MapPin, Calendar } from "@/components/ui/icons"
import { ContactForm } from "@/components/public/contact-form"

export const metadata: Metadata = {
  title: "Contact Us | Evergreen Diagnostic & Polyclinic",
  description: "Get in touch with Evergreen Diagnostic & Polyclinic for enquiries about doctors, lab tests, and scheduling.",
}

const contactDetails = [
  {
    icon: Mail,
    title: "Email",
    value: "admin@evergreenhealthandlifestyle.com",
    href: "mailto:admin@evergreenhealthandlifestyle.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "Phone",
    value: "8927800443",
    href: "tel:8927800443",
    description: "Mon – Sat, 9 AM – 9 PM",
  },
  {
    icon: MapPin,
    title: "Address",
    value: "Arrah Shibtala Beside Tapobancity Durgapur 713212",
    description: "Evergreen Diagnostic & Polyclinic, Durgapur",
  },
  {
    icon: Calendar,
    title: "Response Time",
    value: "Within 24 hours",
    description: "We aim to reply within one business day",
  },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#0078a3] font-sans relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[5%] left-[-10%] w-[700px] h-[700px] rounded-full bg-[#0078a3]/[0.05] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#e5a93b]/[0.03] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#0ea5e9]/[0.04] blur-[130px] pointer-events-none -z-10" />

      {/* Hero header */}
      <section className="relative px-6 pt-28 pb-12 md:px-8 md:pt-36 md:pb-16 mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-[#0078a3] text-xs font-bold uppercase tracking-[0.15em]">
            Get In Touch
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0078a3] leading-tight">
            Contact Us
          </h1>
          <p className="text-sm md:text-base text-[#4B6A73] leading-relaxed max-w-[60ch]">
            Have a question about a doctor, lab test, or how our enquiry process works? We're here to help.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="h-px bg-[#e2e8f0]" />
      </div>

      {/* Contact cards + Map + Form */}
      <section className="relative px-6 py-12 md:px-8 md:py-16 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Contact cards */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {contactDetails.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#e2e8f0] bg-white p-5 transition-all duration-200 hover:shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:border-[#0078a3]/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#0078a3]/5 text-[#0078a3] group-hover:bg-[#0078a3]/10 transition-colors">
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#8AA4AE] mb-0.5">
                        {item.title}
                      </h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium text-[#0078a3] hover:text-[#0078a3] transition-colors block truncate"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[#0078a3]">
                          {item.value}
                        </p>
                      )}
                      <p className="text-xs text-[#8AA4AE] mt-0.5">{item.description}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[#e2e8f0] overflow-hidden h-full min-h-[300px] lg:min-h-[420px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117711.96400514276!2d87.2877478!3d23.5350443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f77281c55db9e5%3A0x500f3b4c5b1e3a0!2sDurgapur%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "inherit" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Evergreen Diagnostic & Polyclinic Location"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="h-px bg-[#e2e8f0]" />
      </div>

      {/* Contact Form */}
      <section className="relative px-6 py-12 md:px-8 md:py-16 mx-auto max-w-3xl">
        <div className="flex flex-col gap-6 items-center text-center mb-10">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0078a3]">
            Send us a message
          </h2>
          <p className="text-sm text-[#4B6A73] leading-relaxed max-w-[55ch]">
            Fill out the form below and our team will get back to you as soon as possible.
          </p>
        </div>
        <ContactForm />
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-5xl px-6 md:px-8">
        <div className="h-px bg-[#e2e8f0]" />
      </div>

      {/* CTA to browse */}
      <section className="relative px-6 py-12 md:px-8 md:py-16 mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0078a3]">
            Ready to make an enquiry?
          </h2>
          <p className="text-sm text-[#4B6A73] leading-relaxed max-w-[55ch]">
            Browse our doctors and lab tests, send us your details, and we'll call you back to confirm.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/doctors"
              className="inline-flex items-center justify-center rounded-full bg-[#0078a3] hover:bg-[#006080] text-white font-semibold text-sm px-8 py-3 transition-colors duration-200"
            >
              Find a Doctor
            </Link>
            <Link
              href="/lab-tests"
              className="inline-flex items-center justify-center rounded-full border border-[#e2e8f0] hover:border-[#0078a3]/40 text-[#0078a3] font-semibold text-sm px-8 py-3 transition-colors duration-200"
            >
              View Lab Tests
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom spacing */}
      <div className="h-16 md:h-24" />
    </div>
  )
}
