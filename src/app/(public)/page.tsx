import { HeroSection } from "../../components/public/hero-section"
import { StatsSection } from "../../components/public/stats-section"
import { FeaturesSection } from "../../components/public/features-section"
import { FinancialBenefits } from "../../components/public/financial-benefits"
import { ClinicGrowth } from "../../components/public/clinic-growth"
import { Testimonials } from "../../components/public/testimonials"
import { Pricing } from "../../components/public/pricing"

export default function HomePage() {
  return (
    <div className="bg-white text-neutral-900 overflow-x-hidden min-h-screen">
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <FinancialBenefits />
      <ClinicGrowth />
      <Testimonials />
      <Pricing />
    </div>
  )
}

