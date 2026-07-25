"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EditMedicineDialog } from "./edit-medicine-dialog"
import { deleteMedicine } from "@/app/admin/actions"

export type MedicineRow = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  sortOrder: number
}

export const columns: ColumnDef<MedicineRow>[] = [
  {
    accessorKey: "name",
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
      <span className="font-medium">{row.original.name}</span>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <span className="max-w-64 block truncate text-muted-foreground text-sm">
        {row.original.description}
      </span>
    ),
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => (
      <span className="font-medium">
        ₹{row.original.price.toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => {
      const stock = row.original.stock
      const variant = stock === 0 ? "destructive" : stock < 10 ? "secondary" : "default"
      return <Badge variant={variant}>{stock}</Badge>
    },
  },
  {
    accessorKey: "sortOrder",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Order
          <ArrowUpDown data-icon="inline-end" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.sortOrder}</span>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const medicine = row.original
      return (
        <div className="flex items-center gap-1">
          <EditMedicineDialog medicine={medicine} />
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive"
            onClick={async () => {
              if (!confirm(`Remove "${medicine.name}"?`)) return
              const res = await deleteMedicine(medicine.id)
              if (res.success) {
                toast.success(res.message)
              } else {
                toast.error(res.message)
              }
            }}
          >
            <span className="sr-only">Remove medicine</span>
            <Trash2Icon className="size-4" />
          </Button>
        </div>
      )
    },
  },
]
