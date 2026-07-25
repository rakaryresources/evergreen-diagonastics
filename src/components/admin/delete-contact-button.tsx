"use client"

import { Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { deleteContact } from "@/app/admin/actions"

export function DeleteContactButton({ id }: { id: string }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="text-destructive"
      onClick={async () => {
        if (!confirm("Delete this contact submission?")) return
        const res = await deleteContact(id)
        if (res.success) {
          toast.success(res.message)
        } else {
          toast.error(res.message)
        }
      }}
    >
      <Trash2Icon className="size-4" />
    </Button>
  )
}
