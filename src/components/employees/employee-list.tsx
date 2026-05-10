"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, RefreshCw, Trash2, Pencil, Eye } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Pagination } from "@/components/ui/pagination"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { EmployeeAvatar } from "./employee-avatar"
import { EmployeeCreateDialog } from "./employee-create-dialog"
import type { EmployeeSummary, StatusFilter } from "../../lib/types/types"

const STATUS_TABS: StatusFilter[] = ["ALL", "ACTIVE", "SUSPENDED"]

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

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric", month: "short", day: "numeric",
  })
}

const LIMIT = 10

export function EmployeeList() {
  const router = useRouter()
  const [employees, setEmployees] = useState<EmployeeSummary[]>([])
  const [tab, setTab] = useState<StatusFilter>("ALL")
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [deleteLoading, setDeleteLoading] = useState(false)

  const fetchEmployees = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams()
      if (tab !== "ALL") params.set("status", tab)
      params.set("page", String(page))
      params.set("limit", String(LIMIT))
      const res = await fetch(`/api/admin/employees?${params.toString()}`)
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to fetch employees")
      }
      const data = await res.json()
      setEmployees(data.employees)
      setTotalPages(data.totalPages)
      setTotal(data.total)
      setSelectedIds(new Set())
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [tab, page])

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  async function handleDelete(id: string) {
    setActionLoading(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/employees/${id}`, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to delete employee")
      }
      fetchEmployees()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed")
    } finally {
      setActionLoading(null)
    }
  }

  async function handleBulkDelete() {
    if (selectedIds.size === 0) return
    setDeleteLoading(true)
    setError(null)
    try {
      await Promise.all(
        Array.from(selectedIds).map((id) =>
          fetch(`/api/admin/employees/${id}`, { method: "DELETE" })
        )
      )
      fetchEmployees()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Bulk delete failed")
    } finally {
      setDeleteLoading(false)
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const toggleSelectAll = () => {
    if (selectedIds.size === employees.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(employees.map((e) => e.id)))
    }
  }

  const selectedCount = selectedIds.size

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {STATUS_TABS.map((t) => (
            <Button
              key={t}
              variant={tab === t ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setTab(t)
                setPage(1)
              }}
            >
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={fetchEmployees} disabled={loading}>
            <RefreshCw className={loading ? "animate-spin" : ""} data-icon="inline-start" />
          </Button>
          <Button size="sm" onClick={() => setDialogOpen(true)}>
            <Plus data-icon="inline-start" />Add Employee
          </Button>
        </div>
      </div>

      <EmployeeCreateDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreated={fetchEmployees}
      />

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {selectedCount > 0 && (
          <div className="flex items-center justify-between rounded-lg border bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-3">
            <Checkbox checked={true} onCheckedChange={() => setSelectedIds(new Set())} className="cursor-pointer" />
            <span className="text-sm font-medium text-foreground">
              {selectedCount} selected
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            className="text-destructive hover:bg-destructive/10"
            onClick={handleBulkDelete}
            disabled={deleteLoading}
          >
            <Trash2 className="size-4" />
            <span className="sr-only">Delete selected</span>
          </Button>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col gap-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Skeleton className="size-4" />
                </TableHead>
                <TableHead>Avatar</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: LIMIT }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="size-4" /></TableCell>
                  <TableCell><Skeleton className="size-8 rounded-full" /></TableCell>
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </TableCell>
                  <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-14 rounded-full" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-8 w-48" />
          </div>
        </div>
      ) : employees.length === 0 ? (
        <div className="text-sm text-muted-foreground py-8 text-center">No employees found.</div>
      ) : (
        <div className="flex flex-col gap-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    checked={selectedCount > 0 && selectedCount === employees.length}
                    onCheckedChange={toggleSelectAll}
                    aria-label="Select all"
                    className="cursor-pointer"
                  />
                </TableHead>
                <TableHead>Avatar</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {employees.map((emp) => {
                const isBusy = actionLoading === emp.id
                const isSelected = selectedIds.has(emp.id)
                return (
                  <TableRow
                    key={emp.id}
                    data-state={isSelected ? "selected" : undefined}
                  >
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={() => toggleSelect(emp.id)}
                        aria-label={`Select ${emp.firstName} ${emp.lastName}`}
                        className="cursor-pointer"
                      />
                    </TableCell>
                    <TableCell>
                      <EmployeeAvatar
                        firstName={emp.firstName}
                        middleName={emp.middleName}
                        lastName={emp.lastName}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {emp.firstName} {emp.lastName}
                        </span>
                        {emp.middleName && (
                          <span className="text-xs text-muted-foreground">{emp.middleName}</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-primary text-sm">
                        {emp.email ?? "—"}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {emp.phone}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(emp.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusBadgeVariant[emp.status] ?? "outline"}>
                        {statusLabel[emp.status] ?? emp.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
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
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {employees.length} of {total} employees
            </p>
            <Pagination
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        </div>
      )}
    </div>
  )
}
