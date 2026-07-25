import type { Metadata } from "next"
import Link from "next/link"
import { Mail, Phone, MapPin } from "@/components/ui/icons"

export const metadata: Metadata = {
  title: "Help & FAQ | Evergreen Diagnostic & Polyclinic",
  description: "Find answers to common questions about doctor enquiries, lab tests, scheduling, and how the Evergreen Diagnostic & Polyclinic platform works.",
}

const categories = [
  {
    title: "Getting Started",
    items: [
      {
        q: "What is Evergreen Diagnostic & Polyclinic?",
        a: "Evergreen Diagnostic & Polyclinic is an enquiry-based platform that connects you with doctors and diagnostic laboratories. You can browse doctor profiles, explore lab tests and health packages, and send us an enquiry. Our admin team receives your enquiry and calls you back to confirm the details — we do not process direct bookings online.",
      },
      {
        q: "How does the enquiry process work?",
        a: (
          <>
            It is simple:
            <ol className="mt-3 flex flex-col gap-2 pl-5 list-decimal marker:text-[#0078a3]">
              <li>Browse our directory of doctors or lab tests.</li>
              <li>Select the doctor or test you are interested in.</li>
              <li>Fill out the enquiry form with your details and preferred timeline.</li>
              <li>Our admin team reviews your enquiry and calls you back to confirm availability and pricing.</li>
              <li>Once confirmed, you can visit the lab or clinic at the scheduled time.</li>
            </ol>
          </>
        ),
      },
      {
        q: "Is this a direct booking platform?",
        a: "No. We facilitate enquiries. When you submit a request, it is sent to our admin dashboard. Our team then contacts you directly via phone to confirm the appointment or test schedule. This ensures accuracy and allows us to match you with the right provider based on availability.",
      },
      {
        q: "Is there a mobile app available?",
        a: "Currently, Evergreen Diagnostic & Polyclinic is available as a web application. You can access it from any browser on your phone, tablet, or computer. A mobile app may be coming in the future.",
      },
      {
        q: "Do I need to create an account to make an enquiry?",
        a: "You can browse doctors and lab tests without an account. To submit an enquiry, you will need to provide your contact details so our team can reach you. Creating an account allows you to track your enquiries and save preferences.",
      },
    ],
  },
  {
    title: "Doctor Enquiries",
    items: [
      {
        q: "How do I find a doctor?",
        a: (
          <>
            Visit our{" "}
            <Link href="/doctors" className="text-[#0078a3] hover:underline font-medium">Doctors</Link>{" "}
            page to browse all available doctors. You can search by name, specialty, or hospital. Each profile includes the doctor's experience, consultation fee, and a description of their practice.
          </>
        ),
      },
      {
        q: "Can I see the doctor's availability before enquiring?",
        a: "Each doctor profile shows their general availability and consultation fee. For specific time slots and real-time availability, please submit an enquiry and our team will coordinate with the doctor's schedule and confirm a convenient time for you.",
      },
      {
        q: "How are consultation fees determined?",
        a: "Consultation fees are set by the individual doctors or their hospitals. The fee displayed on each profile is the standard MRP. Our team will confirm the exact fee when we call you back.",
      },
      {
        q: "Can I request a specific doctor?",
        a: "Yes. When you submit an enquiry, you can specify which doctor you would like to consult. If that doctor is available, we will schedule accordingly. If not, we can suggest alternatives based on your needs.",
      },
    ],
  },
  {
    title: "Lab Test Enquiries",
    items: [
      {
        q: "How do I book a lab test?",
        a: (
          <>
            Browse our{" "}
            <Link href="/lab-tests" className="text-[#0078a3] hover:underline font-medium">Lab Tests</Link>{" "}
            or{" "}
            <Link href="/tests" className="text-[#0078a3] hover:underline font-medium">Health Packages</Link>{" "}
            page. Select the test you need and submit an enquiry. Our team will call you to confirm the appointment timing and any preparation instructions.
          </>
        ),
      },
      {
        q: "Do I need a doctor's prescription for lab tests?",
        a: "Some diagnostic tests require a doctor's prescription. When you submit an enquiry, our team will advise you on whether a prescription is needed for your selected test. If required, you can upload it during the enquiry process.",
      },
      {
        q: "How do I prepare for my lab test?",
        a: "Preparation depends on the type of test. Common requirements include fasting for 8-12 hours before blood work, staying hydrated, or avoiding certain medications. Our team will provide detailed instructions when we confirm your appointment.",
      },
      {
        q: "Can I get tests done at home?",
        a: "Home sample collection is available for select tests. Please mention your preference for home collection when submitting your enquiry, and our team will confirm if it is available for your location and selected test.",
      },
      {
        q: "When will I receive my test results?",
        a: "Report turnaround time varies by test. Typical results are available within 24 to 72 hours. Our team will inform you of the expected timeline when confirming your appointment. Reports are delivered electronically once ready.",
      },
    ],
  },
  {
    title: "Health Packages",
    items: [
      {
        q: "What health packages are available?",
        a: (
          <>
            We offer curated health packages designed for different needs — from basic wellness checkups to comprehensive full-body assessments. Visit our{" "}
            <Link href="/tests" className="text-[#0078a3] hover:underline font-medium">Health Packages</Link>{" "}
            page to explore options and pricing.
          </>
        ),
      },
      {
        q: "Can I customise a health package?",
        a: "Yes. If you need to add or remove specific tests from a package, mention your requirements in the enquiry form. Our team will check feasibility and provide a customised quote.",
      },
    ],
  },
  {
    title: "Enquiry & Confirmation Process",
    items: [
      {
        q: "What happens after I submit an enquiry?",
        a: (
          <>
            Once you submit an enquiry:
            <ol className="mt-3 flex flex-col gap-2 pl-5 list-decimal marker:text-[#0078a3]">
              <li>Your enquiry is sent to our admin dashboard.</li>
              <li>Our team reviews the details and checks availability with the doctor or lab.</li>
              <li>We call you within 24 hours to confirm the appointment, discuss pricing, and answer any questions.</li>
              <li>Once confirmed, you will receive a confirmation with the scheduled date and time.</li>
            </ol>
          </>
        ),
      },
      {
        q: "How long does it take to get a response?",
        a: "Our team typically responds within 24 hours during business days (Monday to Saturday, 9 AM to 6 PM). Enquiries submitted on Sundays or public holidays will be addressed the next business day.",
      },
      {
        q: "Can I cancel or reschedule an enquiry?",
        a: "Yes. You can request a cancellation or rescheduling by contacting our support team. Please note that cancellation and rescheduling policies may vary depending on the doctor or lab you have been scheduled with.",
      },
      {
        q: "Will I receive a confirmation?",
        a: "Yes. Once your appointment or test schedule is confirmed by our team over the phone, we will send you a confirmation message with the details, including the date, time, location, and any preparation instructions.",
      },
    ],
  },
  {
    title: "Pricing & Payment",
    items: [
      {
        q: "What are the fees for consultations and tests?",
        a: "Fees are set by individual doctors and labs. Each profile page displays the standard MRP. Our team will confirm the exact amount when we call you. There are no hidden charges.",
      },
      {
        q: "How do I make a payment?",
        a: "Payment is collected directly by the doctor or lab at the time of your visit. Evergreen Diagnostic & Polyclinic does not process payments on behalf of providers. We are an enquiry-only platform.",
      },
      {
        q: "Are there any service charges from Evergreen Diagnostic & Polyclinic?",
        a: "There are no charges for using the Evergreen Diagnostic & Polyclinic enquiry platform. You pay only the fees set by the doctor or lab directly at the time of your visit.",
      },
    ],
  },
  {
    title: "Account & Privacy",
    items: [
      {
        q: "How do I create an account?",
        a: (
          <>
            Visit our{" "}
            <Link href="/login" className="text-[#0078a3] hover:underline font-medium">Sign In</Link>{" "}
            page to create an account. You will need to provide your name, email address, and phone number. Once registered, you can track your enquiries and manage your preferences.
          </>
        ),
      },
      {
        q: "Is my personal information secure?",
        a: "Yes. We take data protection seriously. Your personal and medical information is encrypted and stored securely. We never share your data with third parties without your consent. For more details, please review our Privacy Policy.",
      },
      {
        q: "Can I delete my account and data?",
        a: "Yes. You can request account deletion by contacting our support team. We will process your request within 7 business days and remove your data in accordance with applicable data protection laws.",
      },
    ],
  },
  {
    title: "Technical Support",
    items: [
      {
        q: "Which browsers are supported?",
        a: "Evergreen Diagnostic & Polyclinic works on all modern browsers including Google Chrome, Mozilla Firefox, Safari, and Microsoft Edge. For the best experience, we recommend using the latest version of your preferred browser.",
      },
      {
        q: "I am having trouble submitting an enquiry. What should I do?",
        a: "If you encounter any issues, please try refreshing the page or clearing your browser cache. If the problem persists, contact our support team and we will assist you promptly.",
      },
      {
        q: "How do I contact support?",
        a: (
          <div className="flex flex-col gap-2 mt-1">
            <span>You can reach us through any of the following channels:</span>
            <div className="flex flex-col gap-1.5 text-sm">
              <span className="flex items-center gap-2">
                <Mail size={15} className="text-[#0078a3]" />
                <a href="mailto:admin@evergreenhealthandlifestyle.com" className="text-[#0078a3] hover:underline">admin@evergreenhealthandlifestyle.com</a>
              </span>
              <span className="flex items-center gap-2">
                <Phone size={15} className="text-[#0078a3]" />
                <a href="tel:8927800443" className="text-[#0078a3] hover:underline">8927800443</a>
              </span>
            </div>
            <span>Our team is available Monday to Saturday, 9 AM to 6 PM.</span>
          </div>
        ),
      },
    ],
  },
]

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white text-[#0078a3] font-sans relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[5%] left-[-10%] w-[700px] h-[700px] rounded-full bg-[#0078a3]/[0.05] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#e5a93b]/[0.03] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#0ea5e9]/[0.04] blur-[130px] pointer-events-none -z-10" />

      {/* Hero header */}
      <section className="relative px-6 pt-28 pb-12 md:px-8 md:pt-36 md:pb-16 mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center gap-4">
          <p className="text-[#0078a3] text-xs font-bold uppercase tracking-[0.15em]">
            Support
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0078a3] leading-tight">
            Help &amp; FAQ
          </h1>
          <p className="text-sm md:text-base text-[#4B6A73] leading-relaxed max-w-[60ch]">
            Everything you need to know about using Evergreen Diagnostic & Polyclinic. Browse by category or use the links below to jump to a section.
          </p>
        </div>
      </section>

      {/* Quick links */}
      <div className="mx-auto max-w-4xl px-6 md:px-8">
        <div className="flex flex-wrap justify-center gap-2 pb-12">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href={`#${cat.title.toLowerCase().replace(/\s+/g, "-")}`}
              className="inline-flex items-center rounded-full border border-[#e2e8f0] bg-white px-4 py-1.5 text-xs font-medium text-[#4B6A73] hover:border-[#0078a3]/30 hover:text-[#0078a3] transition-colors"
            >
              {cat.title}
            </a>
          ))}
        </div>
      </div>

      {/* Categories */}
      <section className="relative px-6 md:px-8 mx-auto max-w-4xl pb-20">
        <div className="flex flex-col gap-14">
          {categories.map((cat) => (
            <div key={cat.title} id={cat.title.toLowerCase().replace(/\s+/g, "-")} className="scroll-mt-24">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight text-[#0078a3] mb-6 pb-3 border-b border-[#e2e8f0]">
                {cat.title}
              </h2>
              <div className="flex flex-col gap-3">
                {cat.items.map((item, i) => (
                  <details
                    key={i}
                    className="group rounded-2xl border border-[#e2e8f0] bg-white open:border-[#0078a3]/25 open:shadow-[0_4px_20px_rgba(15,23,42,0.05)] transition-all duration-200"
                  >
                    <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none text-sm font-medium text-[#0078a3] hover:text-[#0078a3] transition-colors [&::-webkit-details-marker]:hidden">
                      <span>{item.q}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="shrink-0 text-[#8AA4AE] transition-transform duration-200 group-open:rotate-45"
                      >
                        <path d="M8 3V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </summary>
                    <div className="px-5 pb-5 text-sm text-[#4B6A73] leading-relaxed border-t border-[#e2e8f0] pt-4">
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Still need help */}
      <div className="mx-auto max-w-4xl px-6 md:px-8 pb-20">
        <div className="rounded-2xl border border-[#e2e8f0] bg-[#f4f8fa] p-8 md:p-10 text-center">
          <h2 className="text-lg md:text-xl font-semibold tracking-tight text-[#0078a3] mb-2">
            Still have questions?
          </h2>
          <p className="text-sm text-[#4B6A73] max-w-[50ch] mx-auto mb-6">
            Our support team is ready to help. Reach out to us and we'll get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:admin@evergreenhealthandlifestyle.com"
              className="inline-flex items-center gap-2 rounded-full bg-[#0078a3] hover:bg-[#006080] text-white font-semibold text-sm px-6 py-3 transition-colors duration-200"
            >
              <Mail size={16} />
              Email Us
            </a>
            <a
              href="tel:8927800443"
              className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white hover:border-[#0078a3]/30 text-[#0078a3] font-semibold text-sm px-6 py-3 transition-colors duration-200"
            >
              <Phone size={16} />
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
