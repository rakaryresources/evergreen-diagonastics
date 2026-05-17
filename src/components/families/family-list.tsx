"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { RefreshCw, Trash2, Users, Pencil, Eye } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import type { FamilyWithMembers } from "../../lib/types/types"

const roleLabel: Record<string, string> = {
  HEAD: "Head",
  SPOUSE: "Spouse",
  CHILD: "Child",
  PARENT: "Parent",
  GUARDIAN: "Guardian",
  OTHER: "Other",
}

const roleBadgeVariant: Record<string, "default" | "secondary" | "outline"> = {
  HEAD: "default",
  SPOUSE: "secondary",
  CHILD: "outline",
  PARENT: "secondary",
  GUARDIAN: "outline",
  OTHER: "outline",
}

export function FamilyList() {
  const router = useRouter()
  const [families, setFamilies] = useState<FamilyWithMembers[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null)

  const fetchFamilies = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/admin/families?limit=50")
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to fetch families")
      }
      const data = await res.json()
      setFamilies(data.families)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFamilies()
  }, [fetchFamilies])

  async function handleDelete(id: string) {
    if (!confirm("Delete this family? Members will be unlinked but not deleted.")) return
    setDeleteLoading(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/families/${id}`, { method: "DELETE" })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to delete family")
      }
      fetchFamilies()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed")
    } finally {
      setDeleteLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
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

  if (families.length === 0) {
    return (
      <div className="text-sm text-muted-foreground py-8 text-center">
        No families created yet. Use the "Potential Families" tab to create families from customers sharing the same phone number.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{families.length} families</p>
        <Button variant="ghost" size="icon" onClick={fetchFamilies} disabled={loading}>
          <RefreshCw className={loading ? "animate-spin" : ""} data-icon="inline-start" />
        </Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {families.map((family) => (
        <div key={family.id} className="rounded-lg border">
          <div
            className="flex items-center justify-between p-4 cursor-pointer hover:bg-accent/40 transition-colors"
            onClick={() => setExpandedId(expandedId === family.id ? null : family.id)}
          >
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Users className="size-4" />
              </div>
              <div>
                <h3 className="text-sm font-medium">{family.displayName}</h3>
                <p className="text-xs text-muted-foreground">
                  {family.familyCode} · {family.members.length} member{family.members.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon-sm"
                className="cursor-pointer"
                onClick={(e) => { e.stopPropagation(); handleDelete(family.id) }}
                disabled={deleteLoading === family.id}
              >
                <Trash2 className="size-4 text-destructive" />
                <span className="sr-only">Delete</span>
              </Button>
            </div>
          </div>

          {expandedId === family.id && (
            <div className="border-t px-4 pb-4 pt-2">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Code</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {family.members.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">
                        {member.customer.firstName}
                        {member.customer.middleName ? ` ${member.customer.middleName}` : ""} {member.customer.lastName}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs">
                        {member.customer.customerCode}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {member.customer.phone}
                      </TableCell>
                      <TableCell className="text-primary text-sm">
                        {member.customer.email ?? "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={roleBadgeVariant[member.role] ?? "outline"}>
                          {roleLabel[member.role] ?? member.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={member.customer.status === "ACTIVE" ? "default" : "destructive"}>
                          {member.customer.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          className="cursor-pointer"
                          onClick={() => router.push(`/admin/users/${member.customer.id}`)}
                        >
                          <Eye className="size-4" />
                          <span className="sr-only">View</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}