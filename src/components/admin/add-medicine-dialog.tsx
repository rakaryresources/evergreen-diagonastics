"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PlusIcon } from "lucide-react"
import { toast } from "sonner"

import { createMedicine, type CreateMedicineState } from "@/app/admin/actions"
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

const initialState: CreateMedicineState = {
  success: false,
  message: "",
}

export function AddMedicineDialog() {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(createMedicine, initialState)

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
            Add medicine
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a medicine</DialogTitle>
          <DialogDescription>
            The medicine will be published immediately in the public medicine catalog.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents">
          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="medicine-name">Medicine name</FieldLabel>
              <Input
                id="medicine-name"
                name="name"
                placeholder="e.g. Paracetamol 500mg"
                required
                maxLength={120}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="medicine-description">Description</FieldLabel>
              <Input
                id="medicine-description"
                name="description"
                placeholder="Brief description or usage notes"
                maxLength={500}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="medicine-price">Price (₹)</FieldLabel>
              <Input
                id="medicine-price"
                name="price"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                placeholder="120"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="medicine-stock">Stock quantity</FieldLabel>
              <Input
                id="medicine-stock"
                name="stock"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                placeholder="50"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="medicine-sort-order">Sort order</FieldLabel>
              <Input
                id="medicine-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue="0"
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
              {pending ? "Adding..." : "Add medicine"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
