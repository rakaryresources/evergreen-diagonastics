import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type Props = {
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  postalCode: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function PatientAddressForm({ addressLine1, addressLine2, city, state, postalCode, onChange, errors = {} }: Props) {
  const e = (name: string) => errors[name] ?? undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Address</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field data-invalid={!!e("addressLine1")}>
            <FieldLabel htmlFor="uaddr1">Address line 1</FieldLabel>
            <Input id="uaddr1" value={addressLine1} onChange={(e) => onChange("addressLine1", e.target.value)} placeholder="123 Main Street" aria-invalid={!!e("addressLine1")} />
            {e("addressLine1") && <FieldError>{e("addressLine1")}</FieldError>}
          </Field>
          <Field data-invalid={!!e("addressLine2")}>
            <FieldLabel htmlFor="uaddr2">Address line 2</FieldLabel>
            <Input id="uaddr2" value={addressLine2} onChange={(e) => onChange("addressLine2", e.target.value)} placeholder="Apartment, suite, etc." aria-invalid={!!e("addressLine2")} />
            {e("addressLine2") && <FieldError>{e("addressLine2")}</FieldError>}
          </Field>
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!e("city")}>
              <FieldLabel htmlFor="ucity">City</FieldLabel>
              <Input id="ucity" value={city} onChange={(e) => onChange("city", e.target.value)} placeholder="Mumbai" aria-invalid={!!e("city")} />
              {e("city") && <FieldError>{e("city")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("state")}>
              <FieldLabel htmlFor="ustate">State</FieldLabel>
              <Input id="ustate" value={state} onChange={(e) => onChange("state", e.target.value)} placeholder="Maharashtra" aria-invalid={!!e("state")} />
              {e("state") && <FieldError>{e("state")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("postalCode")}>
              <FieldLabel htmlFor="upostal">Postal code</FieldLabel>
              <Input id="upostal" value={postalCode} onChange={(e) => onChange("postalCode", e.target.value)} placeholder="400001" aria-invalid={!!e("postalCode")} />
              {e("postalCode") && <FieldError>{e("postalCode")}</FieldError>}
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
