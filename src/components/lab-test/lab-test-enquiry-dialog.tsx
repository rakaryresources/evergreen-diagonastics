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
import { submitInquiry, type InquiryFormState } from "@/app/actions"
import {
  Building2,
  IndianRupee,
  Loader2Icon,
  Calendar,
  Phone,
  Mail,
  User,
  MessageSquare,
  TriangleAlertIcon,
  FlaskConical,
} from "@/components/ui/icons"
import { LabTestIcon } from "./lab-test-icons"

type LabTestEnquiryDialogProps = {
  test: { name: string; category: string; price: number } | null
  onClose: () => void
}

const initialState: InquiryFormState = {
  success: false,
  message: "",
}

function getCategoryColor(category: string) {
  const norm = category.toLowerCase()
  if (norm.includes("blood") || norm.includes("vitamins") || norm.includes("package")) {
    return { accent: "#0078a3", bg: "bg-[#e0f2fe]", text: "text-[#005c73]" } // Green
  }
  if (norm.includes("diabetes") || norm.includes("kidney") || norm.includes("hormones")) {
    return { accent: "#c49a3c", bg: "bg-[#faf4e8]", text: "text-[#5e4b1e]" } // Gold
  }
  return { accent: "#6b8fa3", bg: "bg-[#eef5f8]", text: "text-[#2d4654]" } // Blue/Slate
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

export function LabTestEnquiryDialog({ test, onClose }: LabTestEnquiryDialogProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(submitInquiry, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
      const timer = setTimeout(() => {
        onClose()
      }, 2800)
      return () => clearTimeout(timer)
    }
  }, [state.success, onClose])

  if (!test) return null

  const { accent, bg, text } = getCategoryColor(test.category)

  return (
    <Dialog open={!!test} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-lg gap-0 overflow-hidden rounded-2xl border-[#e2ecf0] bg-white p-0 soft-dialog sm:max-w-[540px]"
      >
        {/* Top accent line */}
        <div className="h-1 w-full" style={{ backgroundColor: accent }} aria-hidden="true" />

        {/* ── Lab Test Profile Header ── */}
        <div className="relative px-6 pt-6 pb-5">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0 h-14 w-14 overflow-hidden rounded-[14px] border border-[#e2ecf0] bg-[#f4f8fa] shadow-sm flex items-center justify-center">
              <div 
                className="absolute h-8 w-8 rounded-full opacity-[0.08]"
                style={{ backgroundColor: accent }}
              />
              <div style={{ color: accent }} className="relative z-10">
                <LabTestIcon category={test.category} size={28} />
              </div>
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
              <DialogTitle className="text-lg font-medium tracking-tight text-[#0078a3]">
                {test.name}
              </DialogTitle>

              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${bg} ${text}`}>
                  {test.category}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#64748b]">
                <span className="inline-flex items-center gap-1.5">
                  <FlaskConical size={14} className="text-[#9ca8a2]" aria-hidden="true" />
                  Evergreen Diagnostic & Polyclinic Labs
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0078a3]">
                  <IndianRupee size={14} className="text-[#9ca8a2]" aria-hidden="true" />
                  ₹{test.price.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <DialogDescription className="sr-only">
            Enquiry form for lab test: {test.name} under category {test.category}.
          </DialogDescription>
        </div>

        {/* Divider */}
        <div className="mx-6 h-px bg-[#e2ecf0]" aria-hidden="true" />

        {/* ── Body ── */}
        <div className="px-6 py-6">
          {state.success ? (
            <div className="dialog-enter flex flex-col items-center gap-5 py-10 text-center">
              <AnimatedCheck />
              <div>
                <p className="text-lg font-semibold tracking-tight text-[#0078a3]">
                  Enquiry sent
                </p>
                <p className="mt-1.5 max-w-[24ch] text-sm leading-relaxed text-[#64748b]">
                  {state.message}
                </p>
              </div>
              <p className="text-xs text-[#9ca8a2]">This window will close shortly</p>
            </div>
          ) : (
            <form ref={formRef} action={formAction} className="flex flex-col gap-5">
              {/* Submission Payload values */}
              <input type="hidden" name="serviceInterest" value={`Lab Test: ${test.name}`} />
              <input type="hidden" name="preferredChannel" value="Call" />

              <div className="dialog-enter" style={{ "--stagger": "0ms" } as React.CSSProperties}>
                <p className="mb-4 text-sm text-[#64748b]">
                  Provide your information below and our diagnostics team will contact you to schedule the collection.
                </p>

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
                      <Mail size={12} aria-hidden="true" />
                      Email
                    </label>
                    <Input
                      type="email"
                      name="email"
                      placeholder="jane@example.com"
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
                <div className="dialog-enter flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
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
                    "Submit booking request"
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
