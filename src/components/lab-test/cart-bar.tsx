"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronUp, ChevronDown, Trash2, IndianRupee, FlaskConical, ArrowRight } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { CartEnquiryDialog } from "./cart-enquiry-dialog"

export function CartBar() {
  const { items, removeItem, clear, count, total, hydrated } = useCart()
  const [expanded, setExpanded] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const visible = hydrated && count > 0

  return (
    <>
      <AnimatePresence>
        {visible ? (
          <motion.div
            key="cart-bar"
            initial={{ y: 120, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 120, opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 30, mass: 0.7 }}
            className="fixed bottom-4 left-1/2 z-50 w-[min(680px,calc(100vw-2rem))] -translate-x-1/2"
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-white/85 shadow-[0_20px_60px_-12px_rgba(0,80,110,0.35)] backdrop-blur-xl">
              {/* ── Collapsed bar (always visible header) ── */}
              <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
                {/* Cart icon w/ count */}
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0078a3] to-[#005d7d] text-white shadow-md">
                  <FlaskConical size={18} aria-hidden="true" />
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e5a93b] px-1 text-[11px] font-bold text-[#3a2c0e] ring-2 ring-white">
                    {count}
                  </span>
                </div>

                {/* Summary text */}
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748b]">
                    {count} test{count !== 1 ? "s" : ""} in cart
                  </p>
                  <div className="flex items-center gap-1 text-base font-bold tracking-tight text-[#0078a3]">
                    <IndianRupee size={14} aria-hidden="true" />
                    {total.toLocaleString("en-IN")}
                    <span className="ml-1 text-[11px] font-medium text-[#9ca8a2]">
                      est. total
                    </span>
                  </div>
                </div>

                {/* Toggle expand */}
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  className="inline-flex h-9 items-center gap-1 rounded-2xl border border-[#e2ecf0] bg-white px-3 text-xs font-semibold text-[#64748b] transition-all hover:border-[#0078a3]/40 hover:text-[#0078a3] active:scale-95 cursor-pointer"
                  aria-expanded={expanded}
                >
                  {expanded ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronUp size={14} aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">{expanded ? "Hide" : "View"}</span>
                </button>

                {/* Proceed */}
                <button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-2xl bg-[#0078a3] px-4 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#005d7d] active:scale-95 cursor-pointer"
                >
                  Book enquiry
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>

              {/* ── Expanded list ── */}
              <AnimatePresence initial={false}>
                {expanded ? (
                  <motion.div
                    key="list"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-[#e2ecf0] bg-white/60 px-4 py-3 sm:px-5">
                      <ul className="flex max-h-[220px] flex-col divide-y divide-[#eef2f4] overflow-y-auto">
                        {items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center gap-3 py-2.5"
                          >
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f4f8fa] text-[#0078a3]">
                              <FlaskConical size={14} aria-hidden="true" />
                            </div>
                            <div className="flex min-w-0 flex-1 flex-col">
                              <p className="truncate text-sm font-medium text-slate-800">
                                {item.name}
                              </p>
                              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9ca8a2]">
                                {item.category}
                              </p>
                            </div>
                            <span className="inline-flex items-center text-sm font-semibold text-[#0078a3]">
                              <IndianRupee size={12} aria-hidden="true" />
                              {item.price.toLocaleString("en-IN")}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#94a3b8] transition-all hover:bg-red-50 hover:text-red-500 active:scale-90 cursor-pointer"
                              aria-label={`Remove ${item.name} from cart`}
                            >
                              <Trash2 size={14} aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-2 flex items-center justify-between pt-2">
                        <button
                          type="button"
                          onClick={clear}
                          className="text-xs font-semibold text-[#94a3b8] transition-colors hover:text-red-500 cursor-pointer"
                        >
                          Clear all
                        </button>
                        <p className="text-[11px] text-[#9ca8a2]">
                          Prices shown are estimates — final cost confirmed on booking.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <CartEnquiryDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  )
}