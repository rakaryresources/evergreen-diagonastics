import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service | Evergreen Diagnostic & Polyclinic",
  description: "Review the terms and conditions governing the use of Evergreen Diagnostic & Polyclinic's platform, services, and website.",
}

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using the Evergreen Diagnostic & Polyclinic website, platform, or services, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must discontinue use immediately. We reserve the right to update or modify these terms at any time without prior notice; continued use after changes constitutes acceptance of the revised terms.",
  },
  {
    title: "Description of Services",
    content:
      "Evergreen Diagnostic & Polyclinic provides a digital platform that connects patients, doctors, and diagnostic laboratories. Our services include, but are not limited to, online consultation booking, lab test scheduling, report delivery, and practice management tools for healthcare providers. All services are provided on an 'as is' and 'as available' basis, and we make no representations or warranties of any kind, express or implied, regarding the operation or availability of the platform.",
  },
  {
    title: "User Responsibilities",
    content:
      "You agree to provide accurate, current, and complete information when creating an account or booking a service. You are solely responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You must not use the platform for any unlawful or prohibited purpose, including attempting to access data not intended for you or disrupting the platform's security or functionality.",
  },
  {
    title: "Medical Disclaimer",
    content:
      "Evergreen Diagnostic & Polyclinic is a technology platform that facilitates administrative and operational processes. We do not practice medicine, provide medical diagnoses, or offer treatment recommendations. Any content published on the platform — including doctor profiles, test descriptions, or informational articles — is for reference only and does not constitute medical advice. Always consult a qualified healthcare professional for medical concerns. In case of a medical emergency, contact your local emergency services immediately.",
  },
  {
    title: "Appointments & Cancellations",
    content:
      "Appointment and test booking availability is provided by third-party healthcare providers and laboratories. While we strive to ensure accuracy, we do not guarantee the availability of any specific provider or time slot. Cancellation and rescheduling policies are determined by the respective provider and may be subject to fees. Evergreen Diagnostic & Polyclinic is not liable for any losses arising from schedule changes or cancellations made by providers.",
  },
  {
    title: "Intellectual Property",
    content:
      "All content on the Evergreen Diagnostic & Polyclinic platform — including text, graphics, logos, software, and design — is the property of Evergreen Diagnostic & Polyclinic or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written consent. The Evergreen Diagnostic & Polyclinic name, logo, and related marks are our trademarks and may not be used without prior permission.",
  },
  {
    title: "Limitation of Liability",
    content:
      "To the fullest extent permitted by law, Evergreen Diagnostic & Polyclinic and its affiliates, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the platform. This includes, without limitation, loss of data, revenue, or goodwill, even if we have been advised of the possibility of such damages. Our total liability for any claim arising under these terms shall not exceed the amount paid by you to us in the twelve months preceding the event giving rise to the claim.",
  },
  {
    title: "Privacy & Data Protection",
    content:
      "Your use of the platform is governed by our Privacy Policy, which explains how we collect, use, store, and share your personal information. We implement reasonable technical and organisational measures to protect your data, but we cannot guarantee absolute security. By using the platform, you consent to the data practices described in our Privacy Policy.",
  },
  {
    title: "Third-Party Links & Services",
    content:
      "Our platform may contain links to third-party websites, payment gateways, or services that are not owned or controlled by Evergreen Diagnostic & Polyclinic. We are not responsible for the content, privacy practices, or reliability of any third-party services. Accessing such links is at your own risk, and we encourage you to review the terms and policies of any third-party service you use.",
  },
  {
    title: "Termination",
    content:
      "We reserve the right to suspend or terminate your access to the platform at any time, without prior notice or liability, for any reason, including if you breach these Terms of Service. Upon termination, your right to use the platform will immediately cease. Provisions relating to intellectual property, limitation of liability, and dispute resolution shall survive termination.",
  },
  {
    title: "Governing Law & Dispute Resolution",
    content:
      "These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to these terms or your use of the platform shall first be attempted to be resolved through good-faith negotiations. If the dispute cannot be resolved amicably, it shall be referred to binding arbitration in accordance with the Arbitration and Conciliation Act, 1996, and the seat of arbitration shall be the city in which Evergreen Diagnostic & Polyclinic is registered. Each party shall bear its own costs of arbitration.",
  },
  {
    title: "Contact Information",
    content:
      "If you have any questions, concerns, or requests regarding these Terms of Service, please reach out to our support team. We are committed to addressing your inquiries promptly and transparently.",
  },
]

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#0078a3] font-sans relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[5%] left-[-10%] w-[700px] h-[700px] rounded-full bg-[#0078a3]/[0.05] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[30%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#e5a93b]/[0.03] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] rounded-full bg-[#0ea5e9]/[0.04] blur-[130px] pointer-events-none -z-10" />

      {/* Hero header */}
      <section className="relative px-6 pt-28 pb-12 md:px-8 md:pt-36 md:pb-16 mx-auto max-w-[780px]">
        <div className="flex flex-col gap-4">
          <p className="text-[#0078a3] text-xs font-bold uppercase tracking-[0.15em]">
            Legal
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-[#0078a3] leading-tight">
            Terms of Service
          </h1>
          <p className="text-sm md:text-base text-[#4B6A73] leading-relaxed max-w-[60ch]">
            These terms govern your access to and use of the Evergreen Diagnostic & Polyclinic platform, website, and services. Please read them carefully.
          </p>
          <p className="text-xs text-[#8AA4AE] mt-1">
            Last updated: July 2026
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-[780px] px-6 md:px-8">
        <div className="h-px bg-[#e2e8f0]" />
      </div>

      {/* Sections */}
      <section className="relative px-6 py-12 md:px-8 md:py-16 mx-auto max-w-[780px]">
        <div className="flex flex-col gap-10">
          {sections.map((section, index) => (
            <div key={index} className="flex flex-col gap-3">
              <h2 className="text-lg md:text-xl font-semibold tracking-tight text-[#0078a3]">
                {index + 1}. {section.title}
              </h2>
              <p className="text-sm md:text-[15px] text-[#4B6A73] leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom spacing */}
      <div className="h-16 md:h-24" />
    </div>
  )
}
