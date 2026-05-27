"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save } from "@/components/ui/icons"
import { Spinner } from "@/components/ui/spinner"

import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { BusinessForm } from "@/components/business/business-form"
import { businessCreateSchema, formatZodErrors, scrollToFirstError } from "@/lib/validations/business"

const EMPTY_FORM = {
  name: "",
  type: "CORPORATE" as const,
  gstNumber: "",
  contactPersonName: "",
  contactPhone: "",
  contactEmail: "",
  billingAddress1: "",
  billingAddress2: "",
  city: "",
  state: "",
  postalCode: "",
  creditLimit: "0",
}

export default function EmployeeNewBusinessPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({ ...EMPTY_FORM })
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  function setField(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setFieldErrors({})

    const result = businessCreateSchema.safeParse(form)
    if (!result.success) {
      setFieldErrors(formatZodErrors(result.error))
      scrollToFirstError()
      return
    }

    setLoading(true)
    try {
      const res = await fetch("/api/employee/business/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      })

      const data = await res.json()

      if (!res.ok) {
        if (data.fields) {
          setFieldErrors(data.fields)
          scrollToFirstError()
        } else {
          throw new Error(data?.error ?? "Failed to create business")
        }
        return
      }

      router.push(`/employee/business/${data.business.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Creation failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
        </Button>
        <div>
          <h1 className="text-xl font-bold tracking-tight">Add Business</h1>
          <p className="text-sm text-muted-foreground">
            Fill in the business details to create a new business account.
          </p>
        </div>
      </div>

      <form onSubmit={handleCreate} noValidate>
        <div className="flex flex-col gap-6">
          <BusinessForm form={form} setField={setField} errors={fieldErrors} />

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex items-center gap-2">
            <Button type="submit" disabled={loading}>
              {loading ? <Spinner data-icon="inline-start" /> : <Save data-icon="inline-start" />}
              {loading ? "Creating..." : "Create Business"}
            </Button>
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}