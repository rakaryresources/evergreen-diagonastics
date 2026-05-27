"use client"

import { Copy, Check, Mail, KeyRound } from "@/components/ui/icons"
import { useState, useCallback } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"

interface CredentialsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title?: string
  description?: string
  email: string
  password: string
  warningText?: string
  onDone?: () => void
}

export function CredentialsDialog({
  open,
  onOpenChange,
  title = "Password Reset",
  description = "Share these new credentials with the employee.",
  email,
  password,
  warningText = "Copy this password now, it won't be shown again.",
  onDone,
}: CredentialsDialogProps) {
  const [copiedField, setCopiedField] = useState<"email" | "password" | null>(null)

  const handleCopy = useCallback(
    async (field: "email" | "password") => {
      try {
        await navigator.clipboard.writeText(field === "email" ? email : password)
        setCopiedField(field)
        toast.success(`${field === "email" ? "Email" : "Password"} copied to clipboard`)
        setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2000)
      } catch {
        toast.error("Failed to copy to clipboard")
      }
    },
    [email, password]
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          <Alert>
            <Mail className="size-4 text-muted-foreground" />
            <AlertDescription className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-muted-foreground font-medium">Email</span>
                <p className="text-foreground truncate font-mono text-sm">{email}</p>
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleCopy("email")}
                aria-label="Copy email"
              >
                {copiedField === "email" ? (
                  <Check className="size-3.5 text-green-600" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </Button>
            </AlertDescription>
          </Alert>

          <Alert>
            <KeyRound className="size-4 text-muted-foreground" />
            <AlertDescription className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="text-muted-foreground font-medium">Password</span>
                <p className="text-foreground truncate font-mono text-sm">{password}</p>
              </div>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleCopy("password")}
                aria-label="Copy password"
              >
                {copiedField === "password" ? (
                  <Check className="size-3.5 text-green-600" />
                ) : (
                  <Copy className="size-3.5" />
                )}
              </Button>
            </AlertDescription>
          </Alert>

          <p className="text-sm text-muted-foreground text-center">
            {warningText}
          </p>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto"
          >
            Close
          </Button>
          <Button
            onClick={() => {
              onDone?.()
              onOpenChange(false)
            }}
            className="w-full sm:w-auto"
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
