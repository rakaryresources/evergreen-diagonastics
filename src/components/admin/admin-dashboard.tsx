"use client"

import { useState } from "react"
import Link from "next/link"
import { signOut } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { updateInquiryStatus } from "@/app/admin/actions"

type Inquiry = {
  id: string
  fullName: string
  phone: string
  email: string
  serviceInterest: string
  preferredChannel: string
  preferredDate: Date | null
  message: string | null
  status: "NEW" | "CONTACTED" | "BOOKED" | "CLOSED"
  createdAt: Date
}

type Doctor = {
  id: string
  name: string
  specialty: string
  experience: string
  description: string
  image: string | null
  sortOrder: number
}

type Test = {
  id: string
  name: string
  details: string
  category: string
  sortOrder: number
}

type AdminDashboardProps = {
  user: { name?: string | null; email?: string | null }
  inquiries: Inquiry[]
  doctors: Doctor[]
  tests: Test[]
  totalInquiries: number
  newInquiries: number
  bookedInquiries: number
}

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  CONTACTED: "bg-yellow-100 text-yellow-800",
  BOOKED: "bg-green-100 text-green-800",
  CLOSED: "bg-gray-100 text-gray-800",
}

const STATUS_OPTIONS = ["NEW", "CONTACTED", "BOOKED", "CLOSED"] as const

type Tab = "inquiries" | "doctors" | "tests"

export function AdminDashboard({
  user,
  inquiries,
  doctors,
  tests,
  totalInquiries,
  newInquiries,
  bookedInquiries,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>("inquiries")

  return (
    <div className="flex min-h-svh flex-col bg-[#f8f4ec]">
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[#16362f] text-sm font-semibold text-[#f6f2ea]">
              E
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#517264]">Evergreen</p>
              <p className="text-sm font-medium text-[#132a23]">Admin Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-[#5e726a] sm:block">{user.email}</span>
            <form
              action={async () => {
                await signOut()
                window.location.href = "/login"
              }}
            >
              <button type="submit" className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#132a23] transition hover:bg-black/5">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Total inquiries" value={totalInquiries} />
          <StatCard label="New leads" value={newInquiries} />
          <StatCard label="Booked" value={bookedInquiries} />
        </div>

        <div className="mt-8 flex gap-2 border-b border-black/5">
          {(["inquiries", "doctors", "tests"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-3 text-sm font-medium capitalize transition ${
                activeTab === tab
                  ? "border-b-2 border-[#16362f] text-[#16362f]"
                  : "text-[#5e726a] hover:text-[#132a23]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {activeTab === "inquiries" && (
            <InquiriesTab inquiries={inquiries} />
          )}
          {activeTab === "doctors" && <DoctorsTab doctors={doctors} />}
          {activeTab === "tests" && <TestsTab tests={tests} />}
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_18px_50px_rgba(22,54,47,0.05)]">
      <p className="text-xs uppercase tracking-[0.3em] text-[#6a8077]">{label}</p>
      <p className="mt-3 text-4xl font-semibold text-[#132a23]">{value}</p>
    </div>
  )
}

function InquiriesTab({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#5e726a]">{inquiries.length} inquiry{inquiries.length !== 1 ? "ies" : "y"}</p>
        <Link
          href="/api/inquiries/export"
          className="rounded-full bg-[#16362f] px-5 py-2.5 text-sm font-semibold text-[#f6f2ea] transition-transform hover:-translate-y-0.5"
        >
          Download Excel
        </Link>
      </div>

      <div className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white shadow-[0_18px_50px_rgba(22,54,47,0.05)]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-black/5 text-left text-sm">
            <thead className="bg-[#f8f4ec] text-[#4a5b54]">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Interest</th>
                <th className="px-6 py-4 font-semibold">Channel</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {inquiries.map((inquiry) => (
                <InquiryRow key={inquiry.id} inquiry={inquiry} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function InquiryRow({ inquiry }: { inquiry: Inquiry }) {
  const [status, setStatus] = useState(inquiry.status)
  const [pending, setPending] = useState(false)

  async function handleStatusChange(newStatus: string) {
    setPending(true)
    await updateInquiryStatus(inquiry.id, newStatus)
    setStatus(newStatus as typeof inquiry.status)
    setPending(false)
  }

  return (
    <tr className="align-top text-[#132a23]">
      <td className="px-6 py-4">
        <div className="font-semibold">{inquiry.fullName}</div>
      </td>
      <td className="px-6 py-4">
        <div>{inquiry.phone}</div>
        <div className="text-xs text-[#6a8077]">{inquiry.email}</div>
      </td>
      <td className="px-6 py-4">{inquiry.serviceInterest}</td>
      <td className="px-6 py-4">{inquiry.preferredChannel}</td>
      <td className="px-6 py-4">
        {inquiry.preferredDate
          ? new Date(inquiry.preferredDate).toLocaleDateString()
          : "—"}
      </td>
      <td className="px-6 py-4">
        <select
          value={status}
          onChange={(e) => handleStatusChange(e.target.value)}
          disabled={pending}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_COLORS[status] || "bg-gray-100 text-gray-800"}`}
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </td>
      <td className="px-6 py-4 text-xs text-[#6a8077]">
        {new Date(inquiry.createdAt).toLocaleDateString()}
      </td>
    </tr>
  )
}

function DoctorsTab({ doctors }: { doctors: Doctor[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-[#5e726a]">{doctors.length} doctor{doctors.length !== 1 ? "s" : ""}</p>
        <Link
          href="/"
          className="text-sm font-medium text-[#16362f] hover:underline"
        >
         Doctors are managed from the database
        </Link>
      </div>

      {doctors.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-black/10 bg-white p-12 text-center">
          <p className="text-sm text-[#5e726a]">No doctors yet. Seed the database to add doctors.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_18px_50px_rgba(22,54,47,0.06)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#132a23]">{doctor.name}</h3>
                  <p className="text-sm text-[#355348]">{doctor.specialty}</p>
                </div>
                <span className="rounded-full bg-[#e6f1ec] px-3 py-1 text-xs font-semibold text-[#2f5b4d]">
                  {doctor.experience}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#5d7068]">{doctor.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function TestsTab({ tests }: { tests: Test[] }) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-[#5e726a]">{tests.length} test{tests.length !== 1 ? "s" : ""}</p>

      {tests.length === 0 ? (
        <div className="rounded-[1.5rem] border border-dashed border-black/10 bg-white p-12 text-center">
          <p className="text-sm text-[#5e726a]">No tests yet. Seed the database to add tests.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {tests.map((test) => (
            <div
              key={test.id}
              className="rounded-[1.5rem] border border-black/5 bg-white p-6 shadow-[0_18px_50px_rgba(22,54,47,0.05)]"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-[#132a23]">{test.name}</h3>
                <span className="rounded-full bg-[#e6f1ec] px-3 py-1 text-xs font-semibold text-[#2f5b4d]">
                  {test.category}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#5e726a]">{test.details}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}