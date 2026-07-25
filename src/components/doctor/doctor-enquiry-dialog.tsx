"use client"

import { useActionState, useEffect, useRef } from "react"
import { CloudinaryImage } from "@/components/ui/cloudinary-image"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitDoctorInquiry, type DoctorInquiryFormState } from "@/app/actions"
import { resolveDoctorImage } from "@/lib/doctor-image"
import {
  Building2,
  IndianRupee,
  Loader2Icon,
  Calendar,
  Phone,
  User,
  MessageSquare,
  TriangleAlertIcon,
  Hash,
} from "@/components/ui/icons"

type DoctorEnquiryDialogProps = {
  doctor: { name: string; department: string; hospital: string; mrp: number; image?: string | null; description?: string | null } | null
  onClose: () => void
}

const initialState: DoctorInquiryFormState = {
  success: false,
  message: "",
}

function getNameParts(fullName: string) {
  const cleaned = fullName.replace(/^DR\.?\s+/i, "")
  const parts = cleaned.split(/\s+/)
  return { first: parts[0] || "", last: parts.slice(1).join(" ") || undefined }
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

export function DoctorEnquiryDialog({ doctor, onClose }: DoctorEnquiryDialogProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(submitDoctorInquiry, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
      const timer = setTimeout(() => {
        onClose()
      }, 2800)
      return () => clearTimeout(timer)
    }
  }, [state.success, onClose])

  if (!doctor) return null

  const { first, last } = getNameParts(doctor.name)
  const imageUrl = resolveDoctorImage(doctor.name, doctor.image)

  return (
    <Dialog open={!!doctor} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-lg gap-0 overflow-hidden rounded-2xl border-[#e2ecf0] bg-white p-0 soft-dialog sm:max-w-[540px]"
      >
        {/* Top accent */}
        <div className="h-1 w-full bg-[#0078a3]" aria-hidden="true" />

        {/* ── Doctor Profile Header ── */}
        <div className="relative px-6 pt-6 pb-5">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0 h-16 w-16 overflow-hidden rounded-[14px] border border-[#e2ecf0] bg-[#f4f8fa] shadow-sm">
              <CloudinaryImage
                src={imageUrl}
                alt={doctor.name}
                fill
                sizes="64px"
                crop={{ type: "fill", source: true, gravity: "face" }}
                className="absolute inset-0 h-full w-full object-cover filter grayscale contrast-[1.02]"
              />
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <DialogTitle className="text-lg font-medium tracking-tight text-[#0078a3]">
                {doctor.name}
              </DialogTitle>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full bg-[#e0f2fe] px-3 py-1 text-xs font-medium text-[#005c73]">
                  {doctor.department}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#64748b]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 size={14} className="text-[#9ca8a2]" aria-hidden="true" />
                  {doctor.hospital}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#0078a3]">
                  <IndianRupee size={14} className="text-[#9ca8a2]" aria-hidden="true" />
                  Rs. {doctor.mrp.toLocaleString("en-IN")}
                </span>
              </div>
              {doctor.description && (
                <p className="mt-2.5 text-[13px] leading-5 text-[#64748b]">
                  {doctor.description}
                </p>
              )}
            </div>
          </div>

          <DialogDescription className="sr-only">
            Enquiry form for {doctor.name}, {doctor.department} at {doctor.hospital}.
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
              <input type="hidden" name="serviceInterest" value={doctor.name} />
              <input type="hidden" name="preferredChannel" value="Call" />

              <div className="dialog-enter" style={{ "--stagger": "0ms" } as React.CSSProperties}>
                <p className="mb-4 text-sm text-[#64748b]">
                  Fill in your details and we will get back to you with available slots.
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
                      Preferred date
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
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us what you need help with..."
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
                    "Submit enquiry"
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
