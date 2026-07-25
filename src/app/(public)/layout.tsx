import { Header } from "@/components/public/header"
import { Footer } from "@/components/public/footer"
import { CartProvider } from "@/hooks/use-cart"

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <CartProvider>
      <div className="min-h-svh flex flex-col bg-[#f4f8fa] text-[#0078a3] font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </CartProvider>
  )
}

