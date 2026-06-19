import { Header } from "@/components/public/header"
import { Footer } from "@/components/public/footer"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-svh flex flex-col bg-[#f6f2ea] text-[#12261f]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

