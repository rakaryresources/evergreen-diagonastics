"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { Eye, Pencil } from "@/components/ui/icons"
import type { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header"
import { PaginatedList, type PaginatedListConfig } from "@/components/ui/paginated-list"
import { EmployeeAvatar } from "./employee-avatar"
import { formatDate } from "@/lib/utils/date"
import type { EmployeeSummary } from "@/lib/types/types"

const statusLabel: Record<string, string> = {
  ACTIVE: "Active",
  SUSPENDED: "Suspended",
  TERMINATED: "Terminated",
}

const statusBadgeVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ACTIVE: "default",
  SUSPENDED: "destructive",
  TERMINATED: "secondary",
}

const STATUS_TABS = [
  { value: "ALL", label: "All" },
  { value: "ACTIVE", label: "Active" },
  { value: "SUSPENDED", label: "Suspended" },
]

export function EmployeeList() {
  const router = useRouter()

  const columns = useMemo<ColumnDef<EmployeeSummary>[]>(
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
        cell: ({ row }) => {
          const emp = row.original
          return (
            <div className="flex items-center gap-3">
              <EmployeeAvatar firstName={emp.firstName} lastName={emp.lastName} />
              <span className="font-medium text-foreground">
                {emp.firstName} {emp.lastName}
              </span>
            </div>
          )
        },
        accessorFn: (row) => `${row.firstName} ${row.lastName}`,
      },
      {
        accessorKey: "email",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
        cell: ({ row }) => (
          <span className="text-primary text-sm">{row.original.email ?? "—"}</span>
        ),
      },
      {
        accessorKey: "phone",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Phone" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.phone}</span>
        ),
      },
      {
        accessorKey: "createdAt",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Joined" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{formatDate(row.original.createdAt)}</span>
        ),
      },
      {
        accessorKey: "status",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        cell: ({ row }) => (
          <Badge variant={statusBadgeVariant[row.original.status] ?? "outline"}>
            {statusLabel[row.original.status] ?? row.original.status}
          </Badge>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">Actions</div>,
        cell: ({ row }) => {
          const emp = row.original
          return (
            <div className="flex items-center justify-end gap-1">
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => router.push(`/admin/employees/${emp.id}`)}
              >
                <Eye className="size-4" />
                <span className="sr-only">View</span>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => router.push(`/admin/employees/${emp.id}?mode=edit`)}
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
    [router],
  )

  const config = useMemo<PaginatedListConfig<EmployeeSummary>>(
    () => ({
      apiPath: "/api/admin/employees",
      detailBasePath: "/admin/employees",
      addPath: "/admin/employees/new",
      addLabel: "Add Employee",
      statusTabs: STATUS_TABS,
      columns,
      filterColumn: "name",
      filterPlaceholder: "Filter by name or email...",
      emptyMessage: "No employees found.",
      entityName: "employee",
      entityNamePlural: "employees",
    }),
    [columns],
  )

  return <PaginatedList config={config} />
}
