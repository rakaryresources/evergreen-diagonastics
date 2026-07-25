"use client"

import { useActionState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitContact, type ContactFormState } from "@/app/actions"

const initialState: ContactFormState = {
  success: false,
  message: "",
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(submitContact, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
    }
  }, [state.success])

  return (
    <form
      ref={formRef}
      action={formAction}
      className="rounded-[2rem] border border-[#e2e8f0] bg-white p-6 shadow-[0_25px_90px_rgba(22,54,47,0.08)] sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Full name</span>
          <Input
            name="name"
            placeholder="Jane Doe"
            required
            className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Email</span>
          <Input
            type="email"
            name="email"
            placeholder="jane@example.com"
            required
            className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Phone number</span>
          <Input
            name="phone"
            placeholder="+91 98XXXXXX12"
            className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Subject</span>
          <Input
            name="subject"
            placeholder="General enquiry"
            className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]"
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135] sm:col-span-2">
          <span>Message</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us what you need help with."
            required
            className="w-full rounded-[1.25rem] border border-black/10 bg-[#f8f4ec] px-4 py-3 text-sm text-[#132a23] outline-none transition placeholder:text-[#7b8d85] focus:border-[#0078a3]"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#5f7169]">
          {state.message ? state.message : "We will respond within 24 hours."}
        </p>
        <Button
          type="submit"
          size="lg"
          className="h-12 rounded-full bg-[#0078a3] px-6 text-sm font-semibold text-[#f4f8fa] hover:bg-[#0078a3]/95"
          disabled={pending}
        >
          {pending ? "Sending..." : "Send message"}
        </Button>
      </div>

      {state.success ? (
        <div className="mt-4 rounded-2xl border border-[#7cc8b0]/40 bg-[#edf8f3] px-4 py-3 text-sm font-medium text-[#1f5b47]">
          Your message has been sent. Our team will get back to you shortly.
        </div>
      ) : null}
    </form>
  )
}
