import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@/components/ui/icons"
import { LabTestDirectory } from "@/components/lab-test/lab-test-directory"
import { LabTestsHero } from "@/components/lab-test/lab-tests-hero"
import { prisma } from "@/lib/db"
import { DIAGNOSTICS_CATEGORIES } from "@/lib/test-categories"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Diagnostics | Evergreen Diagnostic & Polyclinic",
  description: "Book routine or advanced laboratory tests with the convenience of home sample collection. Blood tests, diabetes, thyroid, hormones, and more.",
}

const ACCENT = "#f97316"
const HIGHLIGHT = "#fdba74"
const GRADIENT_FROM = "#7c2d12"
const GRADIENT_VIA = "#9a3412"
const GRADIENT_TO = "#f97316"

export default async function LabTestsPage() {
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

  const tests = allTests.filter((t) => DIAGNOSTICS_CATEGORIES.has(t.category))
  const categories = Array.from(new Set(tests.map((test) => test.category)))
  const prices = tests.map((test) => test.price)
  const minPrice = prices.length ? Math.min(...prices) : 0
  const maxPrice = prices.length ? Math.max(...prices) : 0

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-hidden">
      {/* Subtle radial glow light sources (shades and lights) */}
      <div className="absolute top-[8%] left-[-10%] w-[700px] h-[700px] rounded-full bg-orange-500/[0.06] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[650px] h-[650px] rounded-full bg-amber-300/[0.04] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[8%] left-[8%] w-[600px] h-[600px] rounded-full bg-yellow-400/[0.06] blur-[130px] pointer-events-none -z-10" />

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
          titleText="Accurate Diagnostics & Lab Testing"
          subtitleText="From Your Home"
          primaryCta="Browse Diagnostics"
          secondaryCta="Home Sample Collection"
        />
      </section>

      {/* ── Directory ── */}
      <section id="directory" className="scroll-mt-10 bg-white px-6 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Available diagnostics</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                Browse {tests.length} lab-based tests across {categories.length} health departments. Home sample collection available for most tests.
              </p>
            </div>
            <Link
              href="/clinics"
              className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-sky-400/40 hover:text-sky-600 active:scale-[0.98]"
            >
              View clinic services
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
                <h3 className="text-base font-semibold text-slate-900">Need imaging or scans?</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 max-w-xl">
                  Visit our clinic for CT scans, X-rays, ultrasound, endoscopy, cardiac diagnostics, and more advanced procedures.
                </p>
              </div>
              <Link
                href="/clinics"
                className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-sky-400/40 hover:text-sky-600 active:scale-[0.98] shadow-sm"
              >
                Browse clinic services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
