import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type Props = {
  city: string
  address: string
  houseNo: string
  whatsappNo: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeeAddressForm({ city, address, houseNo, whatsappNo, onChange, errors = {} }: Props) {
  const e = (name: string) => errors[name] ?? undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Address</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("city")}>
              <FieldLabel htmlFor="dcity">City</FieldLabel>
              <Input id="dcity" value={city} onChange={(e) => onChange("city", e.target.value)} placeholder="Mumbai" aria-invalid={!!e("city")} />
              {e("city") && <FieldError>{e("city")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("houseNo")}>
              <FieldLabel htmlFor="dhouseNo">House No</FieldLabel>
              <Input id="dhouseNo" value={houseNo} onChange={(e) => onChange("houseNo", e.target.value)} placeholder="12/A" aria-invalid={!!e("houseNo")} />
              {e("houseNo") && <FieldError>{e("houseNo")}</FieldError>}
            </Field>
          </div>
          <Field data-invalid={!!e("address")}>
            <FieldLabel htmlFor="daddress">Address</FieldLabel>
            <Input id="daddress" value={address} onChange={(e) => onChange("address", e.target.value)} placeholder="Full address" aria-invalid={!!e("address")} />
            {e("address") && <FieldError>{e("address")}</FieldError>}
          </Field>
          <Field data-invalid={!!e("whatsappNo")}>
            <FieldLabel htmlFor="dwhatsapp">WhatsApp</FieldLabel>
            <Input id="dwhatsapp" type="text" inputMode="tel" autoComplete="tel" value={whatsappNo} onChange={(e) => onChange("whatsappNo", e.target.value)} placeholder="9876543210" aria-invalid={!!e("whatsappNo")} />
            {e("whatsappNo") && <FieldError>{e("whatsappNo")}</FieldError>}
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
