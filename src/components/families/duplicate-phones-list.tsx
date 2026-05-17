"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Link2, Plus, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { FamilyCreateDialog } from "./family-create-dialog"
import type { DuplicatePhoneGroup } from "../../lib/types/types"

export function DuplicatePhonesList() {
  const router = useRouter()
  const [duplicates, setDuplicates] = useState<DuplicatePhoneGroup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedGroup, setSelectedGroup] = useState<DuplicatePhoneGroup | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const fetchDuplicates = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/admin/families/duplicates")
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to fetch duplicates")
      }
      const data = await res.json()
      setDuplicates(data.duplicates)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDuplicates()
  }, [fetchDuplicates])

  function handleCreateFamily(group: DuplicatePhoneGroup) {
    setSelectedGroup(group)
    setDialogOpen(true)
  }

  function handleCreated() {
    setDialogOpen(false)
    setSelectedGroup(null)
    fetchDuplicates()
    setRefreshKey((k) => k + 1)
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-lg border p-4">
            <Skeleton className="h-5 w-40 mb-2" />
            <Skeleton className="h-3 w-24 mb-4" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (duplicates.length === 0) {
    return (
      <div className="text-sm text-muted-foreground py-8 text-center">
        No customers found with duplicate phone numbers. All customers have unique phone numbers, or families have already been created for all duplicates.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {duplicates.length} phone number{duplicates.length !== 1 ? "s" : ""} with multiple registrations
        </p>
        <Button variant="ghost" size="icon" onClick={fetchDuplicates} disabled={loading}>
          <RefreshCw className={loading ? "animate-spin" : ""} data-icon="inline-start" />
        </Button>
      </div>

      {duplicates.map((group) => (
        <div key={group.phone} className="rounded-lg border">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-orange-100 text-orange-700">
                <Link2 className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-medium font-mono">{group.phone}</h3>
                <p className="text-xs text-muted-foreground">
                  {group.count} customer{group.count !== 1 ? "s" : ""} registered
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {group.hasFamily ? (
                <Badge variant="default">Family: {group.familyDisplayName}</Badge>
              ) : (
                <Button
                  size="sm"
                  onClick={() => handleCreateFamily(group)}
                >
                  <Plus data-icon="inline-start" />
                  Create Family
                </Button>
              )}
            </div>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Joined</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {group.customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">
                    {customer.firstName}
                    {customer.middleName ? ` ${customer.middleName}` : ""} {customer.lastName}
                  </TableCell>
                  <TableCell className="text-muted-foreground text-xs">
                    {customer.customerCode}
                  </TableCell>
                  <TableCell className="text-primary text-sm">
                    {customer.email ?? "—"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={customer.status === "ACTIVE" ? "default" : "destructive"}>
                      {customer.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(customer.createdAt).toLocaleDateString("en-IN", {
                      year: "numeric", month: "short", day: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="cursor-pointer"
                      onClick={() => router.push(`/admin/users/${customer.id}`)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ))}

      <FamilyCreateDialog
        key={refreshKey}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreated={handleCreated}
        initialMembers={selectedGroup?.customers.map((c) => ({
          customerId: c.id,
          role: "OTHER",
          customer: {
            id: c.id,
            customerCode: c.customerCode,
            firstName: c.firstName,
            middleName: c.middleName,
            lastName: c.lastName,
            phone: c.phone,
            email: c.email,
            status: c.status,
          },
        })) ?? []}
        defaultName={selectedGroup
          ? (() => {
              const lastNames = [...new Set(selectedGroup.customers.map((c) => c.lastName))]
              return lastNames.length === 1 ? `${lastNames[0]} Family` : "Family"
            })()
          : ""}
      />
    </div>
  )
}