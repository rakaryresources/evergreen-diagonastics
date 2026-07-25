"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PencilIcon } from "lucide-react"
import { toast } from "sonner"

import { updateTest, type UpdateTestState } from "@/app/admin/actions"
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
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const initialState: UpdateTestState = {
  success: false,
  message: "",
}

type Test = {
  id: string
  name: string
  category: string
  price: number
  details: string
  sortOrder: number
}

type CategoryOption = {
  id: string
  name: string
  type: "CLINIC" | "DIAGNOSTICS"
}

export function EditTestDialog({ test, categories }: { test: Test; categories: CategoryOption[] }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(updateTest, initialState)

  const clinicCategories = categories.filter((c) => c.type === "CLINIC")
  const diagnosticsCategories = categories.filter((c) => c.type === "DIAGNOSTICS")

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
            <span className="sr-only">Edit test</span>
            <PencilIcon className="size-4" />
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit lab test</DialogTitle>
          <DialogDescription>
            Update the details for {test.name}.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents" key={open ? `open-${test.id}` : `closed-${test.id}`}>
          <input type="hidden" name="id" value={test.id} />
          <input type="hidden" name="isActive" value="true" />

          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-test-name">Test name</FieldLabel>
              <Input
                id="edit-test-name"
                name="name"
                defaultValue={test.name}
                required
                maxLength={120}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-test-category">Category</FieldLabel>
              <Select name="category" defaultValue={test.category} required>
                <SelectTrigger id="edit-test-category">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Clinic-based</SelectLabel>
                    {clinicCategories.map((c) => (
                      <SelectItem key={c.id} value={c.name}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectGroup>
                    <SelectLabel>Diagnostics</SelectLabel>
                    {diagnosticsCategories.map((c) => (
                      <SelectItem key={c.id} value={c.name}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-test-price">Price (₹)</FieldLabel>
              <Input
                id="edit-test-price"
                name="price"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={test.price}
                required
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-test-details">Details</FieldLabel>
              <Input
                id="edit-test-details"
                name="details"
                defaultValue={test.details}
                required
                maxLength={500}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-test-sort-order">Sort order</FieldLabel>
              <Input
                id="edit-test-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={test.sortOrder}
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
