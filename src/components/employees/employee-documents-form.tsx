import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

type Props = {
  offerLetter: string
  joiningLetter: string
  experienceLetter: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeeDocumentsForm({
  offerLetter, joiningLetter, experienceLetter, onChange, errors = {},
}: Props) {
  const e = (name: string) => errors[name] ?? undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field data-invalid={!!e("offerLetter")}>
            <FieldLabel htmlFor="doffer">Offer letter URL</FieldLabel>
            <Input id="doffer" value={offerLetter} onChange={(e) => onChange("offerLetter", e.target.value)} placeholder="https://..." aria-invalid={!!e("offerLetter")} />
            {e("offerLetter") && <FieldError>{e("offerLetter")}</FieldError>}
          </Field>
          <Field data-invalid={!!e("joiningLetter")}>
            <FieldLabel htmlFor="djoin">Joining letter URL</FieldLabel>
            <Input id="djoin" value={joiningLetter} onChange={(e) => onChange("joiningLetter", e.target.value)} placeholder="https://..." aria-invalid={!!e("joiningLetter")} />
            {e("joiningLetter") && <FieldError>{e("joiningLetter")}</FieldError>}
          </Field>
          <Field data-invalid={!!e("experienceLetter")}>
            <FieldLabel htmlFor="dexp">Experience letter URL</FieldLabel>
            <Input id="dexp" value={experienceLetter} onChange={(e) => onChange("experienceLetter", e.target.value)} placeholder="https://..." aria-invalid={!!e("experienceLetter")} />
            {e("experienceLetter") && <FieldError>{e("experienceLetter")}</FieldError>}
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
