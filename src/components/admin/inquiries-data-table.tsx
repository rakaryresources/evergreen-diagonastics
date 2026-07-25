"use client"

import { useState } from "react"
import { Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { DataTable } from "@/components/admin/data-table"
import { columns, type InquiryRow } from "@/components/admin/inquiries-columns"
import { deleteInquiries } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"

export function InquiriesDataTable({ data }: { data: InquiryRow[] }) {
  const [pending, setPending] = useState(false)

  return (
    <DataTable
      columns={columns}
      data={data}
      filterColumn="fullName"
      filterPlaceholder="Filter by name..."
      getRowId={(row) => row.id}
      toolbarActions={({ selectedRows, clearSelection }) => {
        const count = selectedRows.length
        if (!count) return null

        return (
          <Button
            variant="destructive"
            size="sm"
            disabled={pending}
            onClick={async () => {
              if (
                !confirm(
                  `Delete ${count} selected inquir${count !== 1 ? "ies" : "y"}? This cannot be undone.`
                )
              ) {
                return
              }

              setPending(true)
              const res = await deleteInquiries(selectedRows.map((row) => row.id))
              if (res.success) {
                toast.success(res.message)
                clearSelection()
              } else {
                toast.error(res.message)
              }
              setPending(false)
            }}
          >
            <Trash2Icon className="size-4" />
            Delete selected ({count})
          </Button>
        )
      }}
    />
  )
}
