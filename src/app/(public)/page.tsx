import { HeroSection } from "@/components/public/hero-section"
import { ServicesSection } from "@/components/public/services-section"
import { StatsSection } from "@/components/public/stats-section"
import { FeaturesSection } from "@/components/public/features-section"
import { FinancialBenefits } from "@/components/public/financial-benefits"
import { ClinicGrowth } from "@/components/public/clinic-growth"
import { Testimonials } from "@/components/public/testimonials"
export default function HomePage() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden min-h-screen">
      <HeroSection />
      <ServicesSection />
      <StatsSection />
      <FeaturesSection />
      <FinancialBenefits />
      <ClinicGrowth />
      <Testimonials />
    </div>
  )
}
