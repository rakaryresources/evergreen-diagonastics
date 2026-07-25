import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@/components/ui/icons"
import { MedicineDirectory } from "@/components/medicine/medicine-directory"
import { MedicineHero } from "@/components/medicine/medicine-hero"
import { prisma } from "@/lib/db"
import type { MedicineDirectoryItem } from "@/components/medicine/medicine-directory"

export const metadata: Metadata = {
  title: "Medicine | Evergreen Diagnostic & Polyclinic",
  description: "Browse genuine medicines and health essentials at Evergreen Diagnostic & Polyclinic pharmacy.",
}

const ACCENT = "#22c55e"
const HIGHLIGHT = "#86efac"
const GRADIENT_FROM = "#14532d"
const GRADIENT_VIA = "#166534"
const GRADIENT_TO = "#22c55e"

export default async function MedicinePage() {
  let medicines: { id: string; name: string; description: string; price: number; stock: number }[] = []

  try {
    medicines = await prisma.medicine.findMany({
      where: { isActive: true },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
      },
    })
  } catch {
    // Table may not exist yet; render empty state gracefully
  }

  const directoryItems: MedicineDirectoryItem[] = medicines.map((m) => ({
    id: m.id,
    name: m.name,
    description: m.description,
    price: m.price,
    stock: m.stock,
  }))

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans relative overflow-hidden">
      {/* Subtle radial glow light sources */}
      <div className="absolute top-[8%] left-[-10%] w-[700px] h-[700px] rounded-full bg-green-500/[0.06] blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-[-10%] w-[650px] h-[650px] rounded-full bg-emerald-300/[0.04] blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[8%] left-[8%] w-[600px] h-[600px] rounded-full bg-lime-400/[0.06] blur-[130px] pointer-events-none -z-10" />

      {/* ── Hero ── */}
      <section className="relative overflow-visible p-6 md:p-8 mx-auto">
        <MedicineHero
          totalMedicines={directoryItems.length}
          accentColor={ACCENT}
          gradientFrom={GRADIENT_FROM}
          gradientVia={GRADIENT_VIA}
          gradientTo={GRADIENT_TO}
          highlightColor={HIGHLIGHT}
          titleText="Your Trusted"
          subtitleText="Pharmacy Partner"
          primaryCta="Browse Medicines"
          secondaryCta="Prescription Support"
          badgeText="Genuine Medicines Guaranteed"
        />
      </section>

      {/* ── Directory ── */}
      <section id="directory" className="scroll-mt-10 bg-white px-6 py-10 md:px-8 md:py-14">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-slate-900">Pharmacy catalog</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-500">
                {directoryItems.length > 0
                  ? `Browse ${directoryItems.length} genuine medicines and health essentials available at our pharmacy.`
                  : "Our pharmacy catalog is being updated. Check back soon for available medicines."}
              </p>
            </div>
            <Link
              href="/doctors"
              className="inline-flex h-9 w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-pink-400/40 hover:text-pink-500 active:scale-[0.98]"
            >
              View doctors
              <ArrowRight data-icon="inline-end" size={14} aria-hidden="true" />
            </Link>
          </div>

          <MedicineDirectory medicines={directoryItems} accentColor={ACCENT} />
        </div>
      </section>

      {/* Bottom informational callout card */}
      <section className="bg-white px-6 pb-14 md:px-8 md:pb-20">
        <div className="mx-auto max-w-[1180px]">
          <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-6 md:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Need a prescription?</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 max-w-xl">
                  Consult with our certified doctors to get a valid prescription before ordering medicines. Our specialists are available for in-person and online consultations.
                </p>
              </div>
              <Link
                href="/doctors"
                className="inline-flex h-10 w-fit shrink-0 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-pink-400/40 hover:text-pink-500 active:scale-[0.98] shadow-sm"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
