"use client"

import { useActionState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { submitInquiry, type InquiryFormState } from "@/app/actions"

type InquiryFormProps = {
  doctors: Array<{
    name: string
    specialty: string
  }>
  tests: Array<{
    name: string
    details: string
  }>
}

const initialState: InquiryFormState = {
  success: false,
  message: "",
}

export function InquiryForm({ doctors, tests }: InquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const [state, formAction, pending] = useActionState(submitInquiry, initialState)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
    }
  }, [state.success])

  return (
    <form
      ref={formRef}
      action={formAction}
      className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_25px_90px_rgba(22,54,47,0.12)] backdrop-blur sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Full name</span>
          <Input name="fullName" placeholder="Jane Doe" required className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]" />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Phone number</span>
          <Input name="phone" placeholder="+91 98XXXXXX12" required className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]" />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Email</span>
          <Input type="email" name="email" placeholder="jane@example.com" required className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23] placeholder:text-[#7b8d85]" />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Preferred channel</span>
          <select
            name="preferredChannel"
            defaultValue="Call"
            className="h-11 w-full rounded-2xl border border-black/10 bg-[#f8f4ec] px-4 text-sm text-[#132a23] outline-none transition focus:border-[#16362f]"
          >
            <option value="Call">Call me</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Visit">Clinic visit</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135] sm:col-span-2">
          <span>Service interest</span>
          <select
            name="serviceInterest"
            defaultValue=""
            required
            className="h-11 w-full rounded-2xl border border-black/10 bg-[#f8f4ec] px-4 text-sm text-[#132a23] outline-none transition focus:border-[#16362f]"
          >
            <option value="" disabled>
              Choose a doctor or test
            </option>
            <optgroup label="Doctors">
              {doctors.map((doctor) => (
                <option key={doctor.name} value={doctor.name}>
                  {doctor.name} - {doctor.specialty}
                </option>
              ))}
            </optgroup>
            <optgroup label="Tests">
              {tests.map((test) => (
                <option key={test.name} value={test.name}>
                  {test.name}
                </option>
              ))}
            </optgroup>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135]">
          <span>Preferred date</span>
          <Input type="date" name="preferredDate" className="h-11 rounded-2xl border-black/10 bg-[#f8f4ec] px-4 text-[#132a23]" />
        </label>

        <label className="space-y-2 text-sm font-medium text-[#234135] sm:col-span-2">
          <span>Message</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell us what you need help with."
            className="w-full rounded-[1.25rem] border border-black/10 bg-[#f8f4ec] px-4 py-3 text-sm text-[#132a23] outline-none transition placeholder:text-[#7b8d85] focus:border-[#16362f]"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#5f7169]">
          {state.message ? state.message : "We will respond with the next available slot."}
        </p>
        <Button type="submit" size="lg" className="h-12 rounded-full bg-[#16362f] px-6 text-sm font-semibold text-[#f6f2ea] hover:bg-[#16362f]/95" disabled={pending}>
          {pending ? "Sending..." : "Submit enquiry"}
        </Button>
      </div>

      {state.success ? (
        <div className="mt-4 rounded-2xl border border-[#7cc8b0]/40 bg-[#edf8f3] px-4 py-3 text-sm font-medium text-[#1f5b47]">
          Your enquiry has been captured. The admin can export it from the dashboard.
        </div>
      ) : null}
    </form>
  )
}