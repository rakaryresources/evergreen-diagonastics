"use client"

import { useActionState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitCartInquiry, type CartInquiryFormState } from "@/app/actions"
import {
  Loader2Icon,
  Calendar,
  Phone,
  Hash,
  User,
  MessageSquare,
  TriangleAlertIcon,
} from "@/components/ui/icons"

const initialState: CartInquiryFormState = {
  success: false,
  message: "",
}

interface CartEnquiryFormProps {
  items: Array<{ id: string; name: string }>
  onSuccess?: () => void
}

export function CartEnquiryForm({ items, onSuccess }: CartEnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(submitCartInquiry, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
      onSuccess?.()
    }
  }, [state.success, onSuccess])

  const itemCount = items.length

  return (
    <div className="rounded-2xl border border-[#e2ecf0] bg-white p-6 shadow-sm sm:p-8">
      <h2 className="mb-1 text-lg font-medium tracking-tight text-[#0078a3]">
        Book enquiry
      </h2>
      <p className="mb-6 text-sm text-[#64748b]">
        Fill in your details once — our team will confirm slots for all selected tests.
      </p>

      <form ref={formRef} action={formAction} className="flex flex-col gap-5">
        {/* Hidden payload: tests in cart + channel */}
        {items.map((item) => (
          <input key={item.id} type="hidden" name="testNames" value={item.name} />
        ))}
        <input type="hidden" name="preferredChannel" value="Call" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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

        <div className="flex flex-col gap-1.5">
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
          <div className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <TriangleAlertIcon size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            {state.message}
          </div>
        ) : null}

        <Button
          type="submit"
          disabled={pending}
          className="mt-2 h-10 w-full rounded-lg bg-[#0078a3] text-sm font-medium text-white hover:bg-[#005a7a] active:scale-[0.97] disabled:opacity-60"
        >
          {pending ? (
            <span className="inline-flex items-center gap-2">
              <Loader2Icon size={16} className="animate-spin-slow" aria-hidden="true" />
              Submitting…
            </span>
          ) : (
            `Submit booking request${itemCount ? ` · ${itemCount} test${itemCount !== 1 ? "s" : ""}` : ""}`
          )}
        </Button>
      </form>
    </div>
  )
}
