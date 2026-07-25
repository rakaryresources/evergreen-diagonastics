"use client"

import { useActionState, useEffect, useRef } from "react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitCartInquiry, type CartInquiryFormState } from "@/app/actions"
import {
  IndianRupee,
  Loader2Icon,
  Calendar,
  Phone,
  Hash,
  User,
  MessageSquare,
  TriangleAlertIcon,
  FlaskConical,
  CheckCircle2,
} from "@/components/ui/icons"
import { useCart } from "@/hooks/use-cart"

type CartEnquiryDialogProps = {
  open: boolean
  onClose: () => void
}

const initialState: CartInquiryFormState = {
  success: false,
  message: "",
}

function AnimatedCheck() {
  return (
    <div className="success-ring relative flex h-16 w-16 items-center justify-center">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="absolute inset-0">
        <circle cx="32" cy="32" r="30" stroke="#0078a3" strokeWidth="2" fill="none" />
      </svg>
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#0078a3"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="success-check"
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
    </div>
  )
}

export function CartEnquiryDialog({ open, onClose }: CartEnquiryDialogProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const { items, total, clear } = useCart()
  const [state, formAction, pending] = useActionState(submitCartInquiry, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
      clear()
      const timer = setTimeout(() => {
        onClose()
      }, 2800)
      return () => clearTimeout(timer)
    }
  }, [state.success, onClose, clear])

  const hasItems = items.length > 0

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-lg gap-0 overflow-hidden rounded-2xl border-[#e2ecf0] bg-white p-0 soft-dialog sm:max-w-[540px]"
      >
        {/* Top accent line */}
        <div className="h-1 w-full bg-[#0078a3]" aria-hidden="true" />

        {/* ── Header: cart summary ── */}
        <div className="relative px-6 pt-6 pb-5 sm:px-6">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0 h-14 w-14 overflow-hidden rounded-[14px] border border-[#e2ecf0] bg-[#f4f8fa] shadow-sm flex items-center justify-center">
              <div className="absolute h-8 w-8 rounded-full bg-[#0078a3]/[0.08]" />
              <FlaskConical size={26} className="relative z-10 text-[#0078a3]" />
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e5a93b] px-1 text-[11px] font-bold text-[#3a2c0e] ring-2 ring-white">
                {items.length}
              </span>
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <DialogTitle className="text-lg font-medium tracking-tight text-[#0078a3]">
                Book {items.length} test{items.length !== 1 ? "s" : ""} in one enquiry
              </DialogTitle>
              <p className="mt-1 text-sm text-[#64748b]">
                Fill in your details once — our team will confirm slots for all selected tests.
              </p>

              {/* Compact test chips */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {items.slice(0, 6).map((item) => (
                  <span
                    key={item.id}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e2ecf0] bg-[#f4f8fa] px-2.5 py-0.5 text-[11px] font-medium text-[#3a5560]"
                  >
                    {item.name}
                    <span className="inline-flex items-center text-[#0078a3]">
                      <IndianRupee size={10} aria-hidden="true" />
                      {item.price.toLocaleString("en-IN")}
                    </span>
                  </span>
                ))}
                {items.length > 6 ? (
                  <span className="inline-flex items-center rounded-full border border-[#e2ecf0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
                    +{items.length - 6} more
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#eef7fb] px-4 py-2.5">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#0078a3]">
              Estimated total
            </span>
            <span className="inline-flex items-center text-base font-semibold text-[#0078a3]">
              <IndianRupee size={14} aria-hidden="true" />
              {total.toLocaleString("en-IN")}
            </span>
          </div>

          <DialogDescription className="sr-only">
            Enquiry form for {items.length} selected lab tests.
          </DialogDescription>
        </div>

        <div className="mx-6 h-px bg-[#e2ecf0]" aria-hidden="true" />

        {/* ── Body ── */}
        <div className="px-6 py-6">
          {!hasItems ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <FlaskConical size={28} className="text-[#cbd5d8]" />
              <p className="text-sm font-medium text-[#64748b]">
                Your cart is empty. Add some tests to continue.
              </p>
              <Button
                type="button"
                variant="ghost"
                onClick={onClose}
                className="h-10 rounded-lg px-5 text-sm font-medium text-[#0078a3] hover:bg-[#f4f8fa]"
              >
                Browse tests
              </Button>
            </div>
          ) : state.success ? (
            <div className="dialog-enter flex flex-col items-center gap-5 py-10 text-center">
              <AnimatedCheck />
              <div>
                <p className="inline-flex items-center gap-1.5 text-lg font-medium tracking-tight text-[#0078a3]">
                  <CheckCircle2 size={18} aria-hidden="true" />
                  Booking request sent
                </p>
                <p className="mt-1.5 max-w-[28ch] text-sm leading-relaxed text-[#64748b]">
                  {state.message}
                </p>
              </div>
              <p className="text-xs text-[#9ca8a2]">This window will close shortly</p>
            </div>
          ) : (
            <form ref={formRef} action={formAction} className="flex flex-col gap-5">
              {/* Hidden payload: tests in cart + channel */}
              {items.map((item) => (
                <input key={item.id} type="hidden" name="testNames" value={item.name} />
              ))}
              <input type="hidden" name="preferredChannel" value="Call" />

              <div className="dialog-enter" style={{ "--stagger": "0ms" } as React.CSSProperties}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      <User size={12} aria-hidden="true" />
                      Full name
                    </label>
                    <Input
                      name="fullName"
                      placeholder="Jane Doe"
                      required
                      className="form-input h-10 rounded-lg border-[#e2ecf0] bg-[#f4f8fa] px-3.5 text-[#132a23] placeholder:text-[#b5bdb8]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      <Phone size={12} aria-hidden="true" />
                      Phone number
                    </label>
                    <Input
                      name="phone"
                      placeholder="+91 98XXXXXX12"
                      required
                      className="form-input h-10 rounded-lg border-[#e2ecf0] bg-[#f4f8fa] px-3.5 text-[#132a23] placeholder:text-[#b5bdb8]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      <Hash size={12} aria-hidden="true" />
                      Membership ID
                    </label>
                    <Input
                      name="membershipId"
                      placeholder="Enter your membership ID"
                      required
                      className="form-input h-10 rounded-lg border-[#e2ecf0] bg-[#f4f8fa] px-3.5 text-[#132a23] placeholder:text-[#b5bdb8]"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                      <Calendar size={12} aria-hidden="true" />
                      Preferred Date
                    </label>
                    <Input
                      type="date"
                      name="preferredDate"
                      className="form-input h-10 rounded-lg border-[#e2ecf0] bg-[#f4f8fa] px-3.5 text-[#132a23]"
                    />
                  </div>
                </div>
              </div>

              <div className="dialog-enter flex flex-col gap-1.5" style={{ "--stagger": "40ms" } as React.CSSProperties}>
                <label className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#64748b]">
                  <MessageSquare size={12} aria-hidden="true" />
                  Additional Notes
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="E.g. Fasting required, home sample collection details, etc."
                  className="form-input w-full resize-none rounded-lg border border-[#e2ecf0] bg-[#f4f8fa] px-3.5 py-2.5 text-sm text-[#132a23] outline-none placeholder:text-[#b5bdb8]"
                />
              </div>

              {state.message && !state.success ? (
                <div className="dialog-enter flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  <TriangleAlertIcon size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {state.message}
                </div>
              ) : null}

              <div
                className="dialog-enter flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center"
                style={{ "--stagger": "80ms" } as React.CSSProperties}
              >
                <Button
                  type="button"
                  variant="ghost"
                  onClick={onClose}
                  className="h-10 rounded-lg px-5 text-sm font-medium text-[#64748b] hover:bg-[#f4f8fa] hover:text-[#0078a3] active:scale-[0.97]"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={pending}
                  className="h-10 flex-1 rounded-lg bg-[#0078a3] text-sm font-medium text-white hover:bg-[#005a7a] active:scale-[0.97] disabled:opacity-60"
                >
                  {pending ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2Icon size={16} className="animate-spin-slow" aria-hidden="true" />
                      Submitting…
                    </span>
                  ) : (
                    `Submit booking request${items.length ? ` · ${items.length} test${items.length !== 1 ? "s" : ""}` : ""}`
                  )}
                </Button>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}