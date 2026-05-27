"use client"

import { useState } from "react"
import { Trash2 } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const ROLES = ["HEAD", "SPOUSE", "CHILD", "PARENT", "GUARDIAN", "OTHER"] as const

type MemberInput = {
  patientId: string
  role: string
  patient: {
    id: string
    patientCode: string
    firstName: string
    middleName: string | null
    lastName: string
    phone: string
    email: string | null
    status: string
  }
}

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreated: () => void
  initialMembers?: MemberInput[]
  defaultName?: string
}

export function FamilyCreateDialog({ open, onOpenChange, onCreated, initialMembers = [], defaultName = "" }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState(defaultName)
  const [members, setMembers] = useState<MemberInput[]>(
    initialMembers.map((m, i) => ({
      ...m,
      role: i === 0 ? "HEAD" : m.role,
    }))
  )

  function handleOpenChange(next: boolean) {
    onOpenChange(next)
    if (!next) {
      setName(defaultName)
      setMembers(
        initialMembers.map((m, i) => ({
          ...m,
          role: i === 0 ? "HEAD" : m.role,
        }))
      )
      setError(null)
    }
  }

  function setRole(patientId: string, role: string) {
    setMembers((prev) =>
      prev.map((m) => (m.patientId === patientId ? { ...m, role } : m))
    )
  }

  function removeMember(patientId: string) {
    setMembers((prev) => prev.filter((m) => m.patientId !== patientId))
  }

  async function handleCreate() {
    if (!name.trim()) {
      setError("Family name is required")
      return
    }
    if (members.length === 0) {
      setError("At least one member is required")
      return
    }

    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/admin/families/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          displayName: name.trim(),
          members: members.map((m) => ({
            patientId: m.patientId,
            role: m.role,
          })),
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to create family")
      }

      onCreated()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Family</DialogTitle>
          <DialogDescription>
            Group these patients into a family. Assign roles to each member.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <Field>
            <FieldLabel htmlFor="familyName">Family name</FieldLabel>
            <Input
              id="familyName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sharma Family"
            />
          </Field>

          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium">Members ({members.length})</p>
            {members.map((member) => (
              <div
                key={member.patientId}
                className="flex items-center gap-2 rounded-lg border p-3"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {member.patient.firstName}
                    {member.patient.middleName ? ` ${member.patient.middleName}` : ""}{" "}
                    {member.patient.lastName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {member.patient.phone} · {member.patient.patientCode}
                  </p>
                </div>
                <Select
                  value={member.role}
                  onValueChange={(v) => setRole(member.patientId, v)}
                >
                  <SelectTrigger className="w-[110px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ROLES.map((role) => (
                      <SelectItem key={role} value={role}>
                        {role.charAt(0) + role.slice(1).toLowerCase()}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-destructive hover:bg-destructive/10 shrink-0"
                  onClick={() => removeMember(member.patientId)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            ))}
            {members.length === 0 && (
              <p className="text-sm text-muted-foreground py-2 text-center">No members added yet</p>
            )}
          </div>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>Cancel</Button>
          <Button onClick={handleCreate} disabled={loading || members.length === 0}>
            {loading && <Spinner data-icon="inline-start" />}
            {loading ? "Creating..." : "Create Family"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}