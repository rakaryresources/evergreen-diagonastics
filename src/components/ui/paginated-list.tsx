"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, RefreshCw, Trash2 } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"
import {
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type RowSelectionState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Pagination } from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export interface StatusTab {
  value: string
  label: string
}

export interface PaginatedListConfig<TData> {
  apiPath: string
  detailBasePath: string
  addPath?: string
  onAdd?: () => void
  addLabel: string
  addIcon?: React.ReactNode
  statusTabs: StatusTab[]
  columns: ColumnDef<TData>[]
  filterColumn?: string
  filterPlaceholder?: string
  emptyMessage?: string
  entityName?: string
  entityNamePlural?: string
  limit?: number
  confirmDelete?: boolean
  renderSkeleton?: () => React.ReactNode
}

const DEFAULT_LIMIT = 10

export function usePaginatedList<TData>(
  apiPath: string,
  limit: number = DEFAULT_LIMIT,
) {
  const [data, setData] = useState<TData[]>([])
  const [tab, setTab] = useState<string>("ALL")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (tab !== "ALL") params.set("status", tab)
      params.set("page", String(page))
      params.set("limit", String(limit))
      const res = await fetch(`${apiPath}?${params.toString()}`)
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.error ?? "Failed to fetch data")
      }
      const json = await res.json()
      setData(json.businesses ?? json.employees ?? json.patients ?? [])
      setTotalPages(json.totalPages)
      setTotal(json.total)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [apiPath, tab, page, limit])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  async function handleBulkDelete(selectedIds: string[], resourcePath?: string) {
    if (selectedIds.length === 0) return
    const path = resourcePath ?? apiPath
    setDeleteLoading(true)
    setError(null)
    try {
      await Promise.all(
        selectedIds.map((id) =>
          fetch(`${path}/${id}`, { method: "DELETE" }),
        ),
      )
      fetchData()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bulk delete failed")
    } finally {
      setDeleteLoading(false)
    }
  }

  function changeTab(value: string) {
    setTab(value)
    setPage(1)
  }

  return {
    data,
    tab,
    page,
    totalPages,
    total,
    loading,
    error,
    deleteLoading,
    fetchData,
    handleBulkDelete,
    changeTab,
    setPage,
  }
}

export function PaginatedList<TData>({
  config,
}: {
  config: PaginatedListConfig<TData>
}) {
  const router = useRouter()
  const {
    apiPath,
    detailBasePath,
    addPath,
    onAdd,
    addLabel,
    addIcon,
    statusTabs,
    columns,
    filterColumn,
    filterPlaceholder,
    emptyMessage,
    entityName,
    entityNamePlural,
    limit = DEFAULT_LIMIT,
    confirmDelete = false,
    renderSkeleton,
  } = config

  const list = usePaginatedList<TData>(apiPath, limit)

  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({})

  const table = useReactTable({
    data: list.data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    enableRowSelection: true,
  })

  const selectedCount = Object.keys(rowSelection).length
  const effectiveFilterCol = filterColumn ?? "name"
  const filterCol = table.getColumn(effectiveFilterCol)
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null)

  const onBulkDelete = async () => {
    const selectedIds = Object.keys(rowSelection)
    await list.handleBulkDelete(selectedIds)
    setRowSelection({})
    setDeleteTarget(null)
  }

  function renderContent() {
    if (list.loading) {
      if (renderSkeleton) return renderSkeleton()
      return (
        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  {columns.map((col, i) => (
                    <TableHead key={i}>
                      <Skeleton className="h-4 w-16" />
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: limit }).map((_, i) => (
                  <TableRow key={i}>
                    {columns.map((_, j) => (
                      <TableCell key={j}>
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-8 w-48" />
          </div>
        </div>
      )
    }

    if (list.data.length === 0) {
      return (
        <div className="text-sm text-muted-foreground py-8 text-center">
          {emptyMessage ?? `No ${(entityNamePlural ?? "items").toLowerCase()} found.`}
        </div>
      )
    }

    return (
      <div className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && "selected"}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {list.data.length} of {list.total}{" "}
            {(entityNamePlural ?? "items").toLowerCase()}
          </p>
          <Pagination
            page={list.page}
            totalPages={list.totalPages}
            onPageChange={list.setPage}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {statusTabs.map((t) => (
            <Button
              key={t.value}
              variant={list.tab === t.value ? "default" : "outline"}
              size="sm"
              onClick={() => list.changeTab(t.value)}
            >
              {t.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={list.fetchData} disabled={list.loading}>
            <RefreshCw className={list.loading ? "animate-spin" : ""} data-icon="inline-start" />
          </Button>
          {(addPath || onAdd) && (
            <Button size="sm" onClick={() => addPath ? router.push(addPath) : onAdd?.()}>
              {addIcon ?? <Plus data-icon="inline-start" />}
              {addLabel}
            </Button>
          )}
        </div>
      </div>

      {list.error && (
        <Alert variant="destructive">
          <AlertDescription>{list.error}</AlertDescription>
        </Alert>
      )}

      {selectedCount > 0 && (
        <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-3">
            <Checkbox
              checked
              onCheckedChange={() => setRowSelection({})}
              className="cursor-pointer"
            />
            <span className="text-sm font-medium text-foreground">
              {selectedCount} selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-destructive hover:bg-destructive/10"
            onClick={
              confirmDelete
                ? () => setDeleteTarget(selectedCount)
                : onBulkDelete
            }
            disabled={list.deleteLoading}
          >
            <Trash2 className="size-4" />
            <span className="sr-only">Delete selected</span>
          </Button>
        </div>
      )}

      {(filterCol || filterPlaceholder) && (
        <div className="flex items-center gap-2">
          {filterCol && (
            <Input
              placeholder={filterPlaceholder ?? "Filter..."}
              value={(filterCol.getFilterValue() as string) ?? ""}
              onChange={(event) => filterCol.setFilterValue(event.target.value)}
              className="max-w-sm"
            />
          )}
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline" size="sm" className="ml-auto hidden h-8 lg:flex">
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {table
                .getAllColumns()
                .filter((column) => column.getCanHide())
                .map((column) => (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value: boolean) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      {renderContent()}

      {confirmDelete && deleteTarget !== null && (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setDeleteTarget(null)
          }}
        >
          <DialogContent className="sm:max-w-[520px] bg-popover text-popover-foreground ring-1 ring-foreground/10">
            <DialogHeader className="space-y-2">
              <DialogTitle className="text-base font-semibold tracking-tight">
                Confirm to delete the selected {entityNamePlural?.toLowerCase() ?? "items"}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Are you sure you want to delete the selected {deleteTarget}{" "}
                {deleteTarget > 1 ? (entityNamePlural?.toLowerCase() ?? "items") : (entityName?.toLowerCase() ?? "item")}?
                This action cannot be undone.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="grid grid-cols-2 gap-2 sm:gap-3">
              <DialogClose
                render={(
                  <Button variant="outline" className="h-8 w-full">
                    Cancel
                  </Button>
                )}
              />
              <Button
                variant="destructive"
                className="h-8 w-full"
                disabled={list.deleteLoading}
                onClick={onBulkDelete}
              >
                {list.deleteLoading ? (
                  <>
                    <Spinner data-icon="inline-start" />
                    Deleting...
                  </>
                ) : (
                  "Delete"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
