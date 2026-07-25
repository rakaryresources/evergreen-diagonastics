"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PlusIcon } from "lucide-react"
import { toast } from "sonner"

import { createTest, type CreateTestState } from "@/app/admin/actions"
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
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const initialState: CreateTestState = {
  success: false,
  message: "",
}

type CategoryOption = {
  id: string
  name: string
  type: "CLINIC" | "DIAGNOSTICS"
}

export function AddTestDialog({ categories }: { categories: CategoryOption[] }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(createTest, initialState)

  const clinicCategories = categories.filter((c) => c.type === "CLINIC")
  const diagnosticsCategories = categories.filter((c) => c.type === "DIAGNOSTICS")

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
            Add test
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a lab test</DialogTitle>
          <DialogDescription>
            The test will be published immediately in the public tests directory.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents">
          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="test-name">Test name</FieldLabel>
              <Input
                id="test-name"
                name="name"
                placeholder="Complete blood count"
                required
                maxLength={120}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="test-category">Category</FieldLabel>
              <Select name="category" required>
                <SelectTrigger id="test-category">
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
              <FieldDescription>
                Choose the tab this test belongs to.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="test-price">Price (₹)</FieldLabel>
              <Input
                id="test-price"
                name="price"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                placeholder="500"
                required
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="test-details">Details</FieldLabel>
              <Input
                id="test-details"
                name="details"
                placeholder="Includes report delivery within 24 hours"
                required
                maxLength={500}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="test-sort-order">Sort order</FieldLabel>
              <Input
                id="test-sort-order"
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
              {pending ? "Adding..." : "Add test"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
