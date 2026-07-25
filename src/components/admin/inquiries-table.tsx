"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import { updateInquiryStatus, deleteInquiry } from "@/app/admin/actions"

type Inquiry = {
  id: string
  fullName: string
  phone: string
  email: string
  membershipId: string | null
  serviceInterest: string
  preferredChannel: string
  preferredDate: Date | null
  message: string | null
  status: "NEW" | "CONTACTED" | "BOOKED" | "CLOSED"
  createdAt: Date
}

type InquiryRow = Inquiry

const STATUS_VARIANT: Record<
  Inquiry["status"],
  "default" | "secondary" | "destructive" | "outline"
> = {
  NEW: "default",
  CONTACTED: "secondary",
  BOOKED: "outline",
  CLOSED: "destructive",
}

const STATUS_OPTIONS = ["NEW", "CONTACTED", "BOOKED", "CLOSED"] as const

export function InquiriesTable({ inquiries }: { inquiries: Inquiry[] }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {inquiries.length} inquir{inquiries.length !== 1 ? "ies" : "y"}
        </p>
        <a
          href="/api/inquiries/export"
          download
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Download Excel
        </a>
      </div>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Interest</TableHead>
              <TableHead>Channel</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-12">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inquiries.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="h-24 text-center text-muted-foreground"
                >
                  No inquiries yet.
                </TableCell>
              </TableRow>
            ) : (
              inquiries.map((inquiry) => (
                <InquiryRow key={inquiry.id} inquiry={inquiry} />
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

function InquiryRow({ inquiry }: { inquiry: InquiryRow }) {
  const [status, setStatus] = useState(inquiry.status)
  const [pending, setPending] = useState(false)

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as Inquiry["status"]
    setPending(true)
    const res = await updateInquiryStatus(inquiry.id, newStatus)
    if (res?.success) {
      setStatus(newStatus)
    }
    setPending(false)
  }

  return (
    <TableRow>
      <TableCell className="font-medium">{inquiry.fullName}</TableCell>
      <TableCell>
        <div>{inquiry.phone}</div>
        {inquiry.membershipId ? (
          <div className="text-xs text-muted-foreground">ID: {inquiry.membershipId}</div>
        ) : (
          <div className="text-xs text-muted-foreground">{inquiry.email}</div>
        )}
      </TableCell>
      <TableCell>{inquiry.serviceInterest}</TableCell>
      <TableCell>{inquiry.preferredChannel}</TableCell>
      <TableCell>
        {inquiry.preferredDate
          ? new Date(inquiry.preferredDate).toLocaleDateString()
          : "—"}
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>
          <select
            value={status}
            onChange={handleStatusChange}
            disabled={pending}
            className="h-7 rounded-md border border-input bg-background px-1.5 text-xs"
            aria-label="Update status"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </TableCell>
      <TableCell className="text-xs text-muted-foreground">
        {new Date(inquiry.createdAt).toLocaleDateString()}
      </TableCell>
      <TableCell>
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive"
          onClick={async () => {
            if (!confirm(`Delete inquiry from "${inquiry.fullName}"?`)) return
            const res = await deleteInquiry(inquiry.id)
            if (res.success) {
              toast.success(res.message)
            } else {
              toast.error(res.message)
            }
          }}
        >
          <span className="sr-only">Delete inquiry</span>
          <Trash2Icon className="size-4" />
        </Button>
      </TableCell>
    </TableRow>
  )
}
