"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PencilIcon } from "lucide-react"
import { toast } from "sonner"

import { updateCategory, type UpdateCategoryState } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const initialState: UpdateCategoryState = {
  success: false,
  message: "",
}

type Category = {
  id: string
  name: string
  type: "CLINIC" | "DIAGNOSTICS"
  sortOrder: number
}

export function EditCategoryDialog({ category }: { category: Category }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(updateCategory, initialState)

  useEffect(() => {
    if (!state.success) return

    setOpen(false)
    toast.success(state.message)
  }, [state])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="ghost" size="icon">
            <span className="sr-only">Edit category</span>
            <PencilIcon className="size-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit category</DialogTitle>
          <DialogDescription>
            Update the details for {category.name}.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents" key={open ? `open-${category.id}` : `closed-${category.id}`}>
          <input type="hidden" name="id" value={category.id} />
          <input type="hidden" name="isActive" value="true" />

          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-category-name">Category name</FieldLabel>
              <Input
                id="edit-category-name"
                name="name"
                defaultValue={category.name}
                required
                maxLength={80}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-category-type">Tab / Type</FieldLabel>
              <Select name="type" defaultValue={category.type} required>
                <SelectTrigger id="edit-category-type">
                  <SelectValue placeholder="Select which tab this belongs to" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CLINIC">Clinic-based (requires physical visit)</SelectItem>
                  <SelectItem value="DIAGNOSTICS">Diagnostics (lab / home collection)</SelectItem>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-category-sort-order">Sort order</FieldLabel>
              <Input
                id="edit-category-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={category.sortOrder}
              />
            </Field>
          </FieldGroup>

          {!state.success && state.message ? (
            <FieldError>{state.message}</FieldError>
          ) : null}

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2Icon data-icon="inline-start" className="animate-spin" /> : null}
              {pending ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
