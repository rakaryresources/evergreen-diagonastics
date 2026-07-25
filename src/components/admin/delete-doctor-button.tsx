"use client"

import { Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { deleteDoctor } from "@/app/admin/actions"

export function DeleteDoctorButton({ id, name }: { id: string; name: string }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-destructive"
      onClick={async () => {
        if (!confirm(`Remove "${name}" from the directory?`)) return
        const res = await deleteDoctor(id)
        if (res.success) {
          toast.success(res.message)
        } else {
          toast.error(res.message)
        }
      }}
    >
      <Trash2Icon className="size-4 mr-1" />
      Remove
    </Button>
  )
}
