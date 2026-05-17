"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Building2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

type BusinessType = "CORPORATE" | "INSURANCE" | "HOSPITAL" | "CLINIC" | "LAB" | "OTHER"

type FormData = {
  name: string
  type: BusinessType
  gstNumber: string
  contactPersonName: string
  contactEmail: string
  billingAddress1: string
  billingAddress2: string
  city: string
  state: string
  postalCode: string
}

const initialFormData: FormData = {
  name: "",
  type: "OTHER",
  gstNumber: "",
  contactPersonName: "",
  contactEmail: "",
  billingAddress1: "",
  billingAddress2: "",
  city: "",
  state: "",
  postalCode: "",
}

export function B2BOnboardingForm({
  onboardingToken,
  phone,
}: {
  onboardingToken: string
  phone: string
}) {
  const router = useRouter()
  const [form, setForm] = useState<FormData>(initialFormData)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!form.name.trim()) {
      setError("Business name is required")
      return
    }

    setLoading(true)

    const res = await fetch("/api/business/onboard", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        onboardingToken,
        ...form,
      }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json().catch(() => null)
      setError(data?.error ?? "Failed to create business profile")
      return
    }

    const data = await res.json()
    if (data.accessToken && data.refreshToken) {
      const supabase = createClient()
      await supabase.auth.setSession({
        access_token: data.accessToken,
        refresh_token: data.refreshToken,
      })
    }

    router.push(data.redirectTo ?? "/b2b")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Setup your business</CardTitle>
        <CardDescription>
          Complete your business profile for {phone}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="biz-name">Business name</FieldLabel>
              <Input
                id="biz-name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Acme Corporation"
                required
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="biz-type">Business type</FieldLabel>
              <select
                id="biz-type"
                value={form.type}
                onChange={(e) => updateField("type", e.target.value)}
                className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm transition-colors outline-none focus:border-ring focus:ring-3 focus:ring-ring/50"
              >
                <option value="CORPORATE">Corporate</option>
                <option value="INSURANCE">Insurance</option>
                <option value="HOSPITAL">Hospital</option>
                <option value="CLINIC">Clinic</option>
                <option value="LAB">Lab</option>
                <option value="OTHER">Other</option>
              </select>
            </Field>
            <Field>
              <FieldLabel htmlFor="biz-gst">GST number (optional)</FieldLabel>
              <Input
                id="biz-gst"
                value={form.gstNumber}
                onChange={(e) => updateField("gstNumber", e.target.value)}
                placeholder="22AAAAA0000A1Z5"
              />
            </Field>
            <div className="grid grid-cols-2 gap-2">
              <Field>
                <FieldLabel htmlFor="biz-contact-name">Contact person</FieldLabel>
                <Input
                  id="biz-contact-name"
                  value={form.contactPersonName}
                  onChange={(e) => updateField("contactPersonName", e.target.value)}
                  placeholder="Jane Smith"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-contact-email">Contact email</FieldLabel>
                <Input
                  id="biz-contact-email"
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => updateField("contactEmail", e.target.value)}
                  placeholder="jane@acme.com"
                />
              </Field>
            </div>
            <Field>
              <FieldLabel htmlFor="biz-address1">Billing address line 1</FieldLabel>
              <Input
                id="biz-address1"
                value={form.billingAddress1}
                onChange={(e) => updateField("billingAddress1", e.target.value)}
                placeholder="123 Business Park"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="biz-address2">Billing address line 2 (optional)</FieldLabel>
              <Input
                id="biz-address2"
                value={form.billingAddress2}
                onChange={(e) => updateField("billingAddress2", e.target.value)}
                placeholder="Floor, building, etc."
              />
            </Field>
            <div className="grid grid-cols-3 gap-2">
              <Field>
                <FieldLabel htmlFor="biz-city">City</FieldLabel>
                <Input
                  id="biz-city"
                  value={form.city}
                  onChange={(e) => updateField("city", e.target.value)}
                  placeholder="Mumbai"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-state">State</FieldLabel>
                <Input
                  id="biz-state"
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="Maharashtra"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-pincode">Postal code</FieldLabel>
                <Input
                  id="biz-pincode"
                  value={form.postalCode}
                  onChange={(e) => updateField("postalCode", e.target.value)}
                  placeholder="400001"
                />
              </Field>
            </div>

            {error && <FieldError>{error}</FieldError>}

            <Button type="submit" disabled={loading}>
              <Building2 />
              {loading ? "Creating business..." : "Create business profile"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
