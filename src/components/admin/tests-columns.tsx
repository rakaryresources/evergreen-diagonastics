"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, Trash2Icon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { EditTestDialog } from "./edit-test-dialog"
import { deleteTest } from "@/app/admin/actions"

export type TestRow = {
  id: string
  name: string
  category: string
  price: number
  details: string
  sortOrder: number
}

export type CategoryOption = {
  id: string
  name: string
  type: "CLINIC" | "DIAGNOSTICS"
}

function getCategoryTypeLabel(type: "CLINIC" | "DIAGNOSTICS" | null): string {
  if (type === "CLINIC") return "Clinic-based"
  if (type === "DIAGNOSTICS") return "Diagnostics"
  return "Unknown"
}

export function getTestsColumns(categories: CategoryOption[]): ColumnDef<TestRow>[] {
  const typeByName = new Map(categories.map((c) => [c.name, c.type]))

  return [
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
      accessorKey: "category",
      header: "Category",
      cell: ({ row }) => {
        const category = row.original.category
        const type = typeByName.get(category) ?? null
        const typeLabel = getCategoryTypeLabel(type)
        const badgeVariant = type === "CLINIC" ? "default" : type === "DIAGNOSTICS" ? "secondary" : "outline"
        return (
          <div className="flex items-center gap-2">
            <Badge variant="outline">{category}</Badge>
            <Badge variant={badgeVariant} className="text-[10px]">{typeLabel}</Badge>
          </div>
        )
      },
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
      accessorKey: "details",
      header: "Details",
      cell: ({ row }) => (
        <span className="max-w-64 block truncate text-muted-foreground text-sm">
          {row.original.details}
        </span>
      ),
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
        const test = row.original
        return (
          <div className="flex items-center gap-1">
            <EditTestDialog test={test} categories={categories} />
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive"
              onClick={async () => {
                if (!confirm(`Remove "${test.name}"?`)) return
                const res = await deleteTest(test.id)
                if (res.success) {
                  toast.success(res.message)
                } else {
                  toast.error(res.message)
                }
              }}
            >
              <span className="sr-only">Remove test</span>
              <Trash2Icon className="size-4" />
            </Button>
          </div>
        )
      },
    },
  ]
}
