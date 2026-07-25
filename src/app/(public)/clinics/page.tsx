import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Stethoscope } from "@/components/ui/icons"
import { LabTestDirectory } from "@/components/lab-test/lab-test-directory"
import { LabTestsHero } from "@/components/lab-test/lab-tests-hero"
import { prisma } from "@/lib/db"
import { CLINIC_CATEGORIES } from "@/lib/test-categories"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Clinics | Evergreen Diagnostic & Polyclinic",
  description: "Book CT scans, X-rays, ultrasound, endoscopy, dental, cardiac diagnostics and other clinic-based procedures at Evergreen Diagnostic & Polyclinic.",
}

const ACCENT = "#0ea5e9"
const HIGHLIGHT = "#7dd3fc"
const GRADIENT_FROM = "#0c4a6e"
const GRADIENT_VIA = "#075985"
const GRADIENT_TO = "#0ea5e9"

export default async function ClinicsPage() {
  const allTests = await prisma.test.findMany({
    where: { isActive: true },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: {
      id: true,
      name: true,
      category: true,
      price: true,
      details: true,
    },
  })

  const tests = allTests.filter((t) => CLINIC_CATEGORIES.has(t.category))
  const categories = Array.from(new Set(tests.map((test) => test.category)))
  const prices = tests.map((test) => test.price)
  const minPrice = prices.length ? Math.min(...prices) : 0
  const maxPrice = prices.length ? Math.max(...prices) : 0

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-hidden">
      {/* Subtle radial glow light sources (shades and lights) */}
      <div className="absolute top-[8%] left-[-10%] w-[700px] h-[700px] rounded-full bg-sky-500/[0.06] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[650px] h-[650px] rounded-full bg-sky-300/[0.04] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[8%] left-[8%] w-[600px] h-[600px] rounded-full bg-cyan-400/[0.06] blur-[130px] pointer-events-none -z-10" />

      {/* ── Hero ── */}
      <section className="relative overflow-visible p-6 md:p-8 mx-auto">
        <LabTestsHero
          totalTests={tests.length}
          totalCategories={categories.length}
          minPrice={minPrice}
          maxPrice={maxPrice}
          accentColor={ACCENT}
          gradientFrom={GRADIENT_FROM}
          gradientVia={GRADIENT_VIA}
          gradientTo={GRADIENT_TO}
          highlightColor={HIGHLIGHT}
          titleText="Advanced Imaging & Procedures"
          subtitleText="At Our Clinic"
          primaryCta="Browse Clinic Services"
          secondaryCta="View Equipment"
        />
      </section>

      {/* ── Directory ── */}
      <section id="directory" className="scroll-mt-10 bg-white px-6 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Clinic-based services</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                Browse {tests.length} clinic procedures across {categories.length} departments. Visit our state-of-the-art medical centers for imaging, scans, and diagnostics.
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

          <LabTestDirectory tests={tests} accentColor={ACCENT} />
        </div>
      </section>

      {/* Bottom informational callout card */}
      <section className="bg-white px-6 pb-14 md:px-8 md:pb-20">
        <div className="mx-auto max-w-[1180px]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Need a doctor's review after testing?</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 max-w-xl">
                  Easily request consultations with local and Apollo specialists. The Evergreen Diagnostic & Polyclinic doctors directory includes departments, hospitals, and consultation fees.
                </p>
              </div>
              <Link
                href="/doctors"
                className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-pink-400/40 hover:text-pink-500 active:scale-[0.98] shadow-sm"
              >
                <Stethoscope data-icon="inline-start" size={14} aria-hidden="true" />
                Find a specialist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
