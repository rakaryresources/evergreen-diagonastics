"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { Eye, Building2, Pencil } from "@/components/ui/icons"
import type { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header"
import { PaginatedList, type PaginatedListConfig } from "@/components/ui/paginated-list"
import { formatDate } from "@/lib/utils/date"
import type { BusinessSummary } from "@/lib/types/types"

const typeLabel: Record<string, string> = {
  CORPORATE: "Corporate",
  INSURANCE: "Insurance",
  HOSPITAL: "Hospital",
  CLINIC: "Clinic",
  LAB: "Lab",
  OTHER: "Other",
}

const STATUS_TABS = [
  { value: "ALL", label: "All" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
]

export function BusinessList({ basePath, addPath }: { basePath: string; addPath?: string }) {
  const router = useRouter()

  const columns = useMemo<ColumnDef<BusinessSummary>[]>(
    () => [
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
        accessorKey: "name",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
              <Building2 className="size-4 text-primary" />
            </div>
            <span className="font-medium text-foreground">{row.original.name}</span>
          </div>
        ),
      },
      {
        accessorKey: "type",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Type" />,
        cell: ({ row }) => (
          <Badge variant="outline">{typeLabel[row.original.type] ?? row.original.type}</Badge>
        ),
      },
      {
        accessorKey: "contactPersonName",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Contact" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.contactPersonName ?? "—"}</span>
        ),
      },
      {
        accessorKey: "contactPhone",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Phone" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.contactPhone ?? "—"}</span>
        ),
      },
      {
        accessorKey: "isActive",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        cell: ({ row }) => (
          <Badge variant={row.original.isActive ? "default" : "destructive"}>
            {row.original.isActive ? "Active" : "Inactive"}
          </Badge>
        ),
      },
      {
        accessorKey: "createdAt",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Created" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{formatDate(row.original.createdAt)}</span>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => {
          const biz = row.original
          const detailPath = basePath.replace("/api/admin/business", "/admin/business").replace("/api/employee/business", "/employee/business")
          return (
            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => router.push(`${detailPath}/${biz.id}`)}
              >
                <Eye className="size-4" />
                <span className="sr-only">View</span>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => router.push(`${detailPath}/${biz.id}?mode=edit`)}
              >
                <Pencil className="size-4" />
                <span className="sr-only">Edit</span>
              </Button>
            </div>
          )
        },
        enableSorting: false,
        enableHiding: false,
      },
    ],
    [router, basePath],
  )

  const config = useMemo<PaginatedListConfig<BusinessSummary>>(
    () => ({
      apiPath: basePath,
      detailBasePath: basePath,
      addPath,
      addLabel: "Add Business",
      statusTabs: STATUS_TABS,
      columns,
      filterPlaceholder: "Filter by name...",
      emptyMessage: "No businesses found.",
      entityName: "business",
      entityNamePlural: "businesses",
    }),
    [basePath, addPath, columns],
  )

  return <PaginatedList config={config} />
}
