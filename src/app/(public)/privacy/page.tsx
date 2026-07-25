import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Evergreen Diagnostic & Polyclinic",
  description: "Learn how Evergreen Diagnostic & Polyclinic collects, uses, stores, and protects your personal information.",
}

const sections = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide directly when using our platform, including your name, email address, phone number, and any details you share in enquiry forms. When you browse our site, we may automatically collect certain technical information such as your IP address, browser type, device information, and pages visited. This data helps us improve our services and ensure platform security.",
  },
  {
    title: "How We Use Your Information",
    content:
      "We use your information to process and respond to your enquiries, connect you with doctors and diagnostic laboratories, communicate appointment details and updates, and improve our platform and user experience. We may also use your information to send administrative messages, respond to your support requests, and comply with legal obligations.",
  },
  {
    title: "Legal Basis for Processing",
    content:
      "We process your personal information based on one or more of the following legal grounds: your consent (which you may withdraw at any time), the necessity of processing to fulfil our service obligations to you, compliance with legal obligations, and our legitimate interests in operating and improving our platform.",
  },
  {
    title: "Sharing Your Information",
    content:
      "We share your information only as necessary to provide our services. This includes sharing enquiry details with the doctors and diagnostic laboratories you select so they can confirm your appointment. We may also share data with service providers who assist us in operating our platform (such as hosting, analytics, and communication tools), provided they adhere to strict confidentiality agreements. We never sell your personal information to third parties.",
  },
  {
    title: "Data Retention",
    content:
      "We retain your personal information only as long as necessary to fulfil the purposes described in this policy. Enquiry records are retained for the duration required to provide our services and for a reasonable period thereafter to comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer needed, we securely delete or anonymise it.",
  },
  {
    title: "Data Security",
    content:
      "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. This includes encryption in transit and at rest, access controls, and regular security assessments. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "Your Rights",
    content:
      "You have the right to access, correct, or delete your personal information held by us. You may also restrict or object to processing, request data portability, and withdraw consent at any time where processing is based on your consent. To exercise any of these rights, please contact us using the details below. We will respond to your request within the timeframe required by applicable law.",
  },
  {
    title: "Cookies & Tracking",
    content:
      "Our platform uses cookies and similar tracking technologies to enhance your browsing experience, analyse site traffic, and understand where our visitors come from. You can control cookie preferences through your browser settings. Disabling certain cookies may affect the functionality of the platform. We do not use cookies for targeted advertising purposes.",
  },
  {
    title: "Third-Party Links",
    content:
      "Our platform may contain links to third-party websites, including those of doctors, laboratories, and payment processors. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party services you visit.",
  },
  {
    title: "Children's Privacy",
    content:
      "Our platform is not intended for individuals under the age of 18. We do not knowingly collect personal information from minors. If we become aware that a minor has provided us with personal data, we will take steps to delete such information promptly. If you believe a minor has submitted data to us, please contact us immediately.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time to reflect changes in our practices, legal requirements, or operational needs. When we make material changes, we will update the 'Last updated' date at the top of this page and, where appropriate, notify you by email or through a notice on our platform. We encourage you to review this policy periodically.",
  },
  {
    title: "Contact Us",
    content:
      "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at admin@evergreenhealthandlifestyle.com. We are committed to addressing your concerns and will respond promptly.",
  },
]

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-sm md:text-base text-[#4B6A73] leading-relaxed max-w-[60ch]">
            This policy explains how we collect, use, store, and protect your personal information when you use the Evergreen Diagnostic & Polyclinic platform.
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
