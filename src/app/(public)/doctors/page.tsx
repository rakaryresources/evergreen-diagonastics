import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, FlaskConical } from "@/components/ui/icons"
import { DoctorDirectory } from "@/components/doctor/doctor-directory"
import { FeaturedSpecialties } from "@/components/doctor/featured-specialties"
import { DoctorsHero } from "@/components/doctor/doctors-hero"
import { prisma } from "@/lib/db"
import type { DoctorDirectoryItem } from "@/components/doctor/doctor-directory"

export const metadata: Metadata = {
  title: "Doctors | Evergreen Diagnostic & Polyclinic",
  description: "Browse Evergreen Diagnostic & Polyclinic doctor profiles by department, hospital, and consultation fee.",
}

const ACCENT = "#ec4899"
const HIGHLIGHT = "#f9a8d4"
const GRADIENT_FROM = "#831843"
const GRADIENT_VIA = "#9d174d"
const GRADIENT_TO = "#ec4899"

const currencyFormatter = new Intl.NumberFormat("en-IN")

function formatMrp(value: number) {
  return `Rs. ${currencyFormatter.format(value)}`
}

export default async function DoctorsPage() {
  const doctors = await prisma.doctor.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      specialty: true,
      hospital: true,
      fee: true,
      image: true,
      experience: true,
      description: true,
    },
  })

  const directoryItems: DoctorDirectoryItem[] = doctors.map((d) => ({
    id: d.id,
    name: d.name,
    department: d.specialty,
    hospital: d.hospital,
    mrp: d.fee,
    image: d.image,
    experience: d.experience,
    description: d.description,
  }))

  const departments = Array.from(new Set(directoryItems.map((doctor) => doctor.department)))
  const fees = directoryItems.map((doctor) => doctor.mrp)
  const minMrp = fees.length ? Math.min(...fees) : 0
  const maxMrp = fees.length ? Math.max(...fees) : 0

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-hidden">
            {/* Subtle radial glow light sources (shades and lights) */}
      <div className="absolute top-[8%] left-[-10%] w-[700px] h-[700px] rounded-full bg-pink-500/[0.06] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[650px] h-[650px] rounded-full bg-rose-300/[0.04] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[8%] left-[8%] w-[600px] h-[600px] rounded-full bg-fuchsia-400/[0.06] blur-[130px] pointer-events-none -z-10" />
      {/* ── Hero ── */}
      <section className="relative overflow-visible p-6 md:p-8 mx-auto">
        <DoctorsHero
          totalDoctors={directoryItems.length}
          totalDepartments={departments.length}
          minMrp={minMrp}
          maxMrp={maxMrp}
          accentColor={ACCENT}
          gradientFrom={GRADIENT_FROM}
          gradientVia={GRADIENT_VIA}
          gradientTo={GRADIENT_TO}
          highlightColor={HIGHLIGHT}
          titleText="Connect with Certified"
          subtitleText="Medical Specialists"
          primaryCta="Book a Consultation"
          secondaryCta="Explore Specialties"
          badgeText="Verified Medical Specialists"
        />
      </section>

      <FeaturedSpecialties />

      {/* ── Directory ── */}
      <section id="directory" className="scroll-mt-10 bg-white px-6 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Our specialists</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                {directoryItems.length} doctors across {departments.length} departments. Prices shown as MRP.
              </p>
            </div>
            <Link
              href="/tests"
              className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-orange-400/40 hover:text-orange-500 active:scale-[0.98]"
            >
              View lab tests
              <ArrowRight data-icon="inline-end" size={14} aria-hidden="true" />
            </Link>
          </div>

          <DoctorDirectory doctors={directoryItems} accentColor={ACCENT} />
        </div>
      </section>
    </div>
  )
}
