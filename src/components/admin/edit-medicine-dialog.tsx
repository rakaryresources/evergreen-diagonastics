"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PencilIcon } from "lucide-react"
import { toast } from "sonner"

import { updateMedicine, type UpdateMedicineState } from "@/app/admin/actions"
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

const initialState: UpdateMedicineState = {
  success: false,
  message: "",
}

type Medicine = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  sortOrder: number
}

export function EditMedicineDialog({ medicine }: { medicine: Medicine }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(updateMedicine, initialState)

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
          <Button variant="ghost" size="icon">
            <span className="sr-only">Edit medicine</span>
            <PencilIcon className="size-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit medicine</DialogTitle>
          <DialogDescription>
            Update the details for {medicine.name}.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents" key={open ? `open-${medicine.id}` : `closed-${medicine.id}`}>
          <input type="hidden" name="id" value={medicine.id} />

          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-medicine-name">Medicine name</FieldLabel>
              <Input
                id="edit-medicine-name"
                name="name"
                defaultValue={medicine.name}
                required
                maxLength={120}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-medicine-description">Description</FieldLabel>
              <Input
                id="edit-medicine-description"
                name="description"
                defaultValue={medicine.description}
                maxLength={500}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-medicine-price">Price (₹)</FieldLabel>
              <Input
                id="edit-medicine-price"
                name="price"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={medicine.price}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-medicine-stock">Stock quantity</FieldLabel>
              <Input
                id="edit-medicine-stock"
                name="stock"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={medicine.stock}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-medicine-sort-order">Sort order</FieldLabel>
              <Input
                id="edit-medicine-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={medicine.sortOrder}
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
