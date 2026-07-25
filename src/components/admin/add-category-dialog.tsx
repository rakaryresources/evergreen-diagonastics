"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PlusIcon } from "lucide-react"
import { toast } from "sonner"

import { createCategory, type CreateCategoryState } from "@/app/admin/actions"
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
  FieldDescription,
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

const initialState: CreateCategoryState = {
  success: false,
  message: "",
}

export function AddCategoryDialog() {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(createCategory, initialState)

  useEffect(() => {
    if (!state.success) return

    formRef.current?.reset()
    setOpen(false)
    toast.success(state.message)
  }, [state])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add category
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a category</DialogTitle>
          <DialogDescription>
            Categories are divided into Clinic-based and Diagnostics tabs.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents">
          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="category-name">Category name</FieldLabel>
              <Input
                id="category-name"
                name="name"
                placeholder="e.g. Blood Tests"
                required
                maxLength={80}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="category-type">Tab / Type</FieldLabel>
              <Select name="type" required>
                <SelectTrigger id="category-type">
                  <SelectValue placeholder="Select which tab this belongs to" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CLINIC">Clinic-based (requires physical visit)</SelectItem>
                  <SelectItem value="DIAGNOSTICS">Diagnostics (lab / home collection)</SelectItem>
                </SelectContent>
              </Select>
              <FieldDescription>
                Clinic-based tests require a physical visit. Diagnostics are lab-based.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="category-sort-order">Sort order</FieldLabel>
              <Input
                id="category-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue="0"
              />
              <FieldDescription>Lower numbers appear first.</FieldDescription>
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
              {pending ? "Adding..." : "Add category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
