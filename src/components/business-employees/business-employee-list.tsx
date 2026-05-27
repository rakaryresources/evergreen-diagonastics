"use client"

import { useMemo } from "react"
import { useRouter } from "next/navigation"
import { Eye, UserCheck, Pencil } from "@/components/ui/icons"
import type { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DataTableColumnHeader } from "@/components/ui/data-table-column-header"
import { PaginatedList, type PaginatedListConfig } from "@/components/ui/paginated-list"
import { formatDate } from "@/lib/utils/date"
import type { BusinessEmployeeSummary } from "@/lib/types/types"

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  ACTIVE: "default",
  INACTIVE: "destructive",
  ON_LEAVE: "secondary",
  TERMINATED: "destructive",
}

const STATUS_TABS = [
  { value: "ALL", label: "All" },
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "ON_LEAVE", label: "On Leave" },
  { value: "TERMINATED", label: "Terminated" },
]

export function BusinessEmployeeList() {
  const router = useRouter()

  const columns = useMemo<ColumnDef<BusinessEmployeeSummary>[]>(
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
        accessorKey: "firstName",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Name" />,
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
              <UserCheck className="size-4 text-primary" />
            </div>
            <div>
              <span className="font-medium text-foreground">
                {row.original.firstName}{row.original.middleName ? ` ${row.original.middleName}` : ""} {row.original.lastName}
              </span>
              {row.original.employeeCode && (
                <p className="text-xs text-muted-foreground">{row.original.employeeCode}</p>
              )}
            </div>
          </div>
        ),
      },
      {
        accessorKey: "designation",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Designation" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.designation ?? "—"}</span>
        ),
      },
      {
        accessorKey: "department",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Department" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.department ?? "—"}</span>
        ),
      },
      {
        accessorKey: "email",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Email" />,
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.email ?? "—"}</span>
        ),
      },
      {
        accessorKey: "status",
        header: ({ column }) => <DataTableColumnHeader column={column} title="Status" />,
        cell: ({ row }) => (
          <Badge variant={statusVariant[row.original.status] ?? "outline"}>
            {row.original.status.replace("_", " ")}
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
                onClick={() => router.push(`/business/employees/${emp.id}`)}
              >
                <Eye className="size-4" />
                <span className="sr-only">View</span>
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={() => router.push(`/business/employees/${emp.id}?mode=edit`)}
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

  const config = useMemo<PaginatedListConfig<BusinessEmployeeSummary>>(
    () => ({
      apiPath: "/api/business/employees",
      detailBasePath: "/api/business/employees",
      addPath: "/business/employees/new",
      addLabel: "Add Employee",
      statusTabs: STATUS_TABS,
      columns,
      filterColumn: "firstName",
      filterPlaceholder: "Search employees...",
      emptyMessage: "No employees found. Add your first employee to get started.",
      entityName: "employee",
      entityNamePlural: "employees",
    }),
    [columns],
  )

  return (
    <div className="flex flex-col gap-4">
      <PaginatedList config={config} />
    </div>
  )
}
