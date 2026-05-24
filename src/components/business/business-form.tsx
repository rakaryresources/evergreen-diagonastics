"use client"

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const BUSINESS_TYPES = ["CORPORATE", "INSURANCE", "HOSPITAL", "CLINIC", "LAB", "OTHER"] as const

const typeLabel: Record<string, string> = {
  CORPORATE: "Corporate",
  INSURANCE: "Insurance",
  HOSPITAL: "Hospital",
  CLINIC: "Clinic",
  LAB: "Lab",
  OTHER: "Other",
}

type BusinessFormProps = {
  form: Record<string, string>
  setField: (field: string, value: string) => void
  errors: Record<string, string>
}

export function BusinessForm({ form, setField, errors }: BusinessFormProps) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Business Details</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="biz-name">Business Name *</FieldLabel>
                <Input
                  id="biz-name"
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  placeholder="Acme Corporation"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <FieldError>{errors.name}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-type">Business Type</FieldLabel>
                <Select value={form.type} onValueChange={(v) => setField("type", v)}>
                  <SelectTrigger id="biz-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {BUSINESS_TYPES.map((t) => (
                      <SelectItem key={t} value={t}>{typeLabel[t]}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.type && <FieldError>{errors.type}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-gst">GSTIN</FieldLabel>
                <Input
                  id="biz-gst"
                  value={form.gstNumber}
                  onChange={(e) => setField("gstNumber", e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                  aria-invalid={!!errors.gstNumber}
                />
                {errors.gstNumber && <FieldError>{errors.gstNumber}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-contact-name">Contact Person</FieldLabel>
                <Input
                  id="biz-contact-name"
                  value={form.contactPersonName}
                  onChange={(e) => setField("contactPersonName", e.target.value)}
                  placeholder="Jane Smith"
                  aria-invalid={!!errors.contactPersonName}
                />
                {errors.contactPersonName && <FieldError>{errors.contactPersonName}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-contact-phone">Contact Phone</FieldLabel>
                <Input
                  id="biz-contact-phone"
                  value={form.contactPhone}
                  onChange={(e) => setField("contactPhone", e.target.value)}
                  placeholder="9876543210"
                  aria-invalid={!!errors.contactPhone}
                />
                {errors.contactPhone && <FieldError>{errors.contactPhone}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-contact-email">Contact Email</FieldLabel>
                <Input
                  id="biz-contact-email"
                  type="email"
                  value={form.contactEmail}
                  onChange={(e) => setField("contactEmail", e.target.value)}
                  placeholder="jane@acme.com"
                  aria-invalid={!!errors.contactEmail}
                />
                {errors.contactEmail && <FieldError>{errors.contactEmail}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-credit-limit">Credit Limit (₹)</FieldLabel>
                <Input
                  id="biz-credit-limit"
                  type="number"
                  value={form.creditLimit}
                  onChange={(e) => setField("creditLimit", e.target.value)}
                  placeholder="0"
                  aria-invalid={!!errors.creditLimit}
                />
                {errors.creditLimit && <FieldError>{errors.creditLimit}</FieldError>}
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Billing Address</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field className="sm:col-span-2">
                <FieldLabel htmlFor="biz-address1">Address Line 1</FieldLabel>
                <Input
                  id="biz-address1"
                  value={form.billingAddress1}
                  onChange={(e) => setField("billingAddress1", e.target.value)}
                  placeholder="123 Business Park"
                  aria-invalid={!!errors.billingAddress1}
                />
                {errors.billingAddress1 && <FieldError>{errors.billingAddress1}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-address2">Address Line 2</FieldLabel>
                <Input
                  id="biz-address2"
                  value={form.billingAddress2}
                  onChange={(e) => setField("billingAddress2", e.target.value)}
                  placeholder="Floor, building, etc."
                  aria-invalid={!!errors.billingAddress2}
                />
                {errors.billingAddress2 && <FieldError>{errors.billingAddress2}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-city">City</FieldLabel>
                <Input
                  id="biz-city"
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                  placeholder="Mumbai"
                  aria-invalid={!!errors.city}
                />
                {errors.city && <FieldError>{errors.city}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-state">State</FieldLabel>
                <Input
                  id="biz-state"
                  value={form.state}
                  onChange={(e) => setField("state", e.target.value)}
                  placeholder="Maharashtra"
                  aria-invalid={!!errors.state}
                />
                {errors.state && <FieldError>{errors.state}</FieldError>}
              </Field>
              <Field>
                <FieldLabel htmlFor="biz-postal">Postal Code</FieldLabel>
                <Input
                  id="biz-postal"
                  value={form.postalCode}
                  onChange={(e) => setField("postalCode", e.target.value)}
                  placeholder="400001"
                  aria-invalid={!!errors.postalCode}
                />
                {errors.postalCode && <FieldError>{errors.postalCode}</FieldError>}
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
    </>
  )
}