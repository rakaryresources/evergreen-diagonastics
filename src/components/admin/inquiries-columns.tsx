"use client"

import { useState } from "react"
import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { updateInquiryStatus, deleteInquiry } from "@/app/admin/actions"

export type InquiryRow = {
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
  updatedAt: Date
}

const STATUS_VARIANT: Record<
  InquiryRow["status"],
  "default" | "secondary" | "destructive" | "outline"
> = {
  NEW: "default",
  CONTACTED: "secondary",
  BOOKED: "outline",
  CLOSED: "destructive",
}

const STATUS_OPTIONS = ["NEW", "CONTACTED", "BOOKED", "CLOSED"] as const

export const columns: ColumnDef<InquiryRow>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "fullName",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown data-icon="inline-end" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <span className="font-medium">{row.original.fullName}</span>
    ),
  },
  {
    accessorKey: "phone",
    header: "Contact",
    cell: ({ row }) => (
      <div className="space-y-0.5">
        <div>{row.original.phone}</div>
        <div className="text-xs text-muted-foreground">{row.original.email}</div>
        {row.original.membershipId ? (
          <div className="text-xs text-muted-foreground">
            ID: {row.original.membershipId}
          </div>
        ) : null}
      </div>
    ),
  },
  {
    accessorKey: "serviceInterest",
    header: "Interest",
    cell: ({ row }) => (
      <span className="max-w-48 block truncate text-sm">
        {row.original.serviceInterest}
      </span>
    ),
  },
  {
    accessorKey: "preferredChannel",
    header: "Channel",
    cell: ({ row }) => (
      <Badge variant="outline">{row.original.preferredChannel}</Badge>
    ),
  },
  {
    accessorKey: "preferredDate",
    header: "Preferred Date",
    cell: ({ row }) =>
      row.original.preferredDate
        ? new Date(row.original.preferredDate).toLocaleDateString()
        : "—",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const inquiry = row.original
      return <StatusCell inquiry={inquiry} />
    },
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Created
          <ArrowUpDown data-icon="inline-end" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <span className="text-xs text-muted-foreground">
        {new Date(row.original.createdAt).toLocaleDateString()}
      </span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const inquiry = row.original
      return (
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
      )
    },
  },
]

function StatusCell({ inquiry }: { inquiry: InquiryRow }) {
  const [status, setStatus] = useState(inquiry.status)
  const [pending, setPending] = useState(false)

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const newStatus = e.target.value as InquiryRow["status"]
    setPending(true)
    const res = await updateInquiryStatus(inquiry.id, newStatus)
    if (res?.success) {
      setStatus(newStatus)
      toast.success(res.message)
    } else {
      toast.error(res?.message ?? "Failed to update status")
    }
    setPending(false)
  }

  return (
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
  )
}
