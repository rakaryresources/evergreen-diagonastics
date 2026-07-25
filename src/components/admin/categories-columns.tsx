"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EditCategoryDialog } from "./edit-category-dialog"
import { deleteCategory } from "@/app/admin/actions"

function getCategoryTypeLabel(type: "CLINIC" | "DIAGNOSTICS" | null): string {
  if (type === "CLINIC") return "Clinic-based"
  if (type === "DIAGNOSTICS") return "Diagnostics"
  return "Unknown"
}

export type CategoryRow = {
  id: string
  name: string
  type: "CLINIC" | "DIAGNOSTICS"
  sortOrder: number
}

export const columns: ColumnDef<CategoryRow>[] = [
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
    accessorKey: "type",
    header: "Tab / Type",
    cell: ({ row }) => {
      const type = row.original.type
      const label = getCategoryTypeLabel(type)
      const variant = type === "CLINIC" ? "default" : "secondary"
      return (
        <Badge variant={variant}>{label}</Badge>
      )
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
      const category = row.original
      return (
        <div className="flex items-center gap-1">
          <EditCategoryDialog category={category} />
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive"
            onClick={async () => {
              if (!confirm(`Remove "${category.name}"?`)) return
              const res = await deleteCategory(category.id)
              if (res.success) {
                toast.success(res.message)
              } else {
                toast.error(res.message)
              }
            }}
          >
            <span className="sr-only">Remove category</span>
            <Trash2Icon className="size-4" />
          </Button>
        </div>
      )
    },
  },
]
