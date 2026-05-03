"use client"

import { useState, useEffect, useCallback } from "react"
import { Check, X, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Field, FieldLabel } from "@/components/ui/field"

type StaffMember = {
  id: string
  firstName: string
  middleName: string | null
  lastName: string
  phone: string
  email: string | null
  status: "PENDING" | "APPROVED" | "SUSPENDED" | "REJECTED"
  createdAt: string
  approvedAt: string | null
  rejectedReason: string | null
}

type Tab = "PENDING" | "APPROVED" | "REJECTED"

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  APPROVED: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  REJECTED: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  SUSPENDED: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[status] ?? ""}`}
    >
      {status}
    </span>
  )
}

export function StaffManagement() {
  const [staff, setStaff] = useState<StaffMember[]>([])
  const [tab, setTab] = useState<Tab>("PENDING")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState("")
  const [rejectingId, setRejectingId] = useState<string | null>(null)

  const fetchStaff = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const statusParam = tab === "PENDING" ? "PENDING" : tab === "APPROVED" ? "APPROVED" : "REJECTED"
      const res = await fetch(`/api/admin/staff?status=${statusParam}`)
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to fetch staff")
      }
      const data = await res.json()
      setStaff(data.staff)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [tab])

  useEffect(() => {
    fetchStaff()
  }, [fetchStaff])

  async function handleApprove(id: string) {
    setActionLoading(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/staff/${id}/approve`, { method: "POST" })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to approve")
      }
      setStaff((prev) => prev.filter((s) => s.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Approval failed")
    } finally {
      setActionLoading(null)
    }
  }

  async function handleReject(id: string) {
    setActionLoading(id)
    setError(null)
    try {
      const res = await fetch(`/api/admin/staff/${id}/reject`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: rejectReason || null }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => null)
        throw new Error(data?.error ?? "Failed to reject")
      }
      setStaff((prev) => prev.filter((s) => s.id !== id))
      setRejectReason("")
      setRejectingId(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Rejection failed")
    } finally {
      setActionLoading(null)
    }
  }

  const tabs: Tab[] = ["PENDING", "APPROVED", "REJECTED"]

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {tabs.map((t) => (
            <Button
              key={t}
              variant={tab === t ? "default" : "outline"}
              size="sm"
              onClick={() => setTab(t)}
            >
              {t.charAt(0) + t.slice(1).toLowerCase()}
            </Button>
          ))}
        </div>
        <Button variant="ghost" size="icon" onClick={fetchStaff} disabled={loading}>
          <RefreshCw className={`size-4 ${loading ? "animate-spin" : ""}`} />
        </Button>
      </div>

      {error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-950/20 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-sm text-muted-foreground py-8 text-center">Loading...</div>
      ) : staff.length === 0 ? (
        <div className="text-sm text-muted-foreground py-8 text-center">
          No {tab.toLowerCase()} staff members.
        </div>
      ) : (
        <div className="space-y-3">
          {staff.map((member) => (
            <Card key={member.id}>
              <CardHeader className="py-3 px-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-sm font-medium">
                      {member.firstName} {member.middleName ? `${member.middleName} ` : ""}
                      {member.lastName}
                    </CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {member.email ?? member.phone}
                    </p>
                  </div>
                  <StatusBadge status={member.status} />
                </div>
              </CardHeader>
              <CardContent className="px-4 pb-3 pt-0">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Registered: {new Date(member.createdAt).toLocaleDateString()}</span>
                  {member.approvedAt && (
                    <span>Approved: {new Date(member.approvedAt).toLocaleDateString()}</span>
                  )}
                </div>
                {member.status === "REJECTED" && member.rejectedReason && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    Reason: {member.rejectedReason}
                  </p>
                )}
                {member.status === "PENDING" && (
                  <div className="mt-3 flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      disabled={actionLoading === member.id}
                      onClick={() => handleApprove(member.id)}
                    >
                      <Check />
                      {actionLoading === member.id ? "..." : "Approve"}
                    </Button>
                    {rejectingId === member.id ? (
                      <div className="flex items-center gap-2 flex-1">
                        <Input
                          placeholder="Reason (optional)"
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          className="h-7 text-xs"
                        />
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={actionLoading === member.id}
                          onClick={() => handleReject(member.id)}
                        >
                          {actionLoading === member.id ? "..." : "Confirm"}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setRejectingId(null)
                            setRejectReason("")
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setRejectingId(member.id)}
                      >
                        <X />
                        Reject
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
