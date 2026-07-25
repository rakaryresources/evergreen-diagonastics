"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { motion } from "motion/react"
import { useCart } from "@/hooks/use-cart"
import { CartEnquiryForm } from "@/components/lab-test/cart-enquiry-form"
import { Confetti } from "@/components/ui/confetti"
import { IndianRupee, FlaskConical, Trash2, ArrowRight, ShoppingCart, Check } from "@/components/ui/icons"

export default function CartPage() {
  const { items, removeItem, clear, count, total, hydrated } = useCart()
  const [booked, setBooked] = useState(false)

  const handleSuccess = useCallback(() => {
    setBooked(true)
    clear()
  }, [clear])

  if (!hydrated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0078a3] border-t-transparent" />
          <p className="text-sm text-[#64748b]">Loading cart…</p>
        </div>
      </div>
    )
  }

  if (booked) {
    return (
      <div className="relative mx-auto flex min-h-[70vh] max-w-[720px] items-center justify-center px-4 py-16">
        <Confetti duration={4000} />

        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="relative z-20 flex w-full flex-col items-center gap-6 text-center"
        >
          {/* Glowing background orb */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0078a3]/[0.06] blur-3xl" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5a93b]/[0.08] blur-2xl" />

          {/* Animated check ring */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.15, duration: 0.5, type: "spring", stiffness: 200, damping: 15 }}
            className="relative flex h-24 w-24 items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full border-2 border-[#0078a3]/20" />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.35, duration: 0.4, type: "spring", stiffness: 250, damping: 12 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-[#0078a3]"
            >
              <Check size={36} strokeWidth={2} className="text-white" />
            </motion.div>

            {/* Ripple rings */}
            <motion.span
              initial={{ opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 2.2 }}
              transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-[#0078a3]/30"
            />
            <motion.span
              initial={{ opacity: 0.4, scale: 1 }}
              animate={{ opacity: 0, scale: 1.8 }}
              transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-[#0078a3]/20"
            />
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="relative z-10"
          >
            <h1 className="text-2xl font-semibold tracking-tight text-[#0078a3]">
              Booking confirmed!
            </h1>
            <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-[#64748b]">
              Your request has been received. Our team will reach out shortly to confirm your appointment slots.
            </p>
          </motion.div>

          {/* Decorative booked pills */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2ecf0] bg-[#f4f8fa] px-3 py-1 text-xs font-medium text-[#3a5560]">
              <FlaskConical size={12} className="text-[#0078a3]" />
              Lab tests booked
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0078a3]/10 bg-[#eef7fb] px-3 py-1 text-xs font-medium text-[#0078a3]">
              <Check size={12} strokeWidth={2.5} />
              Confirmation pending
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.45 }}
            className="mt-2 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/tests"
              onClick={() => setBooked(false)}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0078a3] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005a7a] active:scale-[0.97]"
            >
              <ShoppingCart size={16} aria-hidden="true" />
              Book more tests
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setBooked(false)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#e2ecf0] bg-white px-6 text-sm font-semibold text-[#64748b] transition-colors hover:bg-[#f4f8fa] hover:text-[#0078a3] active:scale-[0.97] cursor-pointer"
            >
              Back to cart
            </button>
          </motion.div>
        </motion.div>
      </div>
    )
  }

  if (count === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-5 px-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f4f8fa] text-[#cbd5d8]">
          <ShoppingCart size={28} aria-hidden="true" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-[#0078a3]">Your cart is empty</p>
          <p className="mt-1 text-sm text-[#64748b]">Add lab tests to your cart and book them in one go.</p>
        </div>
        <Link
          href="/tests"
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#0078a3] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#005a7a] active:scale-[0.97]"
        >
          Browse tests
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-10 md:px-6 md:py-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_480px] lg:items-start">
        
        {/* Left Column: Cart Items */}
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[#0078a3]">
                Your cart
              </h1>
              <p className="mt-1 text-sm text-[#64748b]">
                {count} test{count !== 1 ? "s" : ""} ready for booking
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={clear}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#e2ecf0] bg-white px-4 text-xs font-semibold text-[#64748b] transition-colors hover:border-red-200 hover:text-red-500 active:scale-95 cursor-pointer"
              >
                <Trash2 size={14} aria-hidden="true" />
                Clear all
              </button>
            </div>
          </div>

          {/* Items list */}
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl border border-[#e2ecf0] bg-white p-4 shadow-sm transition-all hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4f8fa] text-[#0078a3]">
                  <FlaskConical size={18} aria-hidden="true" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-sm font-semibold text-slate-800">{item.name}</p>
                  <p className="text-xs font-medium uppercase tracking-wider text-[#9ca8a2]">{item.category}</p>
                </div>
                <span className="inline-flex items-center text-sm font-bold text-[#0078a3]">
                  <IndianRupee size={13} aria-hidden="true" />
                  {item.price.toLocaleString("en-IN")}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#94a3b8] transition-all hover:bg-red-50 hover:text-red-500 active:scale-90 cursor-pointer"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex items-center justify-between rounded-2xl border border-[#e2ecf0] bg-[#f4f8fa] px-5 py-4">
            <span className="text-sm font-semibold text-[#64748b]">Estimated total</span>
            <span className="inline-flex items-center text-lg font-bold text-[#0078a3]">
              <IndianRupee size={16} aria-hidden="true" />
              {total.toLocaleString("en-IN")}
            </span>
          </div>

          <p className="text-xs text-[#9ca8a2]">
            Prices shown are estimates — final cost is confirmed at the time of booking.
          </p>
        </div>

        {/* Right Column: Inline Enquiry Form */}
        <div className="lg:sticky lg:top-24">
          <CartEnquiryForm items={items} onSuccess={handleSuccess} />
        </div>
        
      </div>
    </div>
  )
}
