import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  firstName: string
  middleName: string
  lastName: string
  gender: string
  dateOfBirth: string
  email: string
  phone: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function PatientPersonalForm({
  firstName, middleName, lastName,
  gender, dateOfBirth, email, phone, onChange, errors = {},
}: Props) {
  const e = (name: string) => errors[name] ?? undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Details</CardTitle>
        <CardDescription>Update the patient&apos;s personal information.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!e("firstName")}>
              <FieldLabel htmlFor="ufirstName">First name</FieldLabel>
              <Input id="ufirstName" value={firstName} onChange={(e) => onChange("firstName", e.target.value)} aria-invalid={!!e("firstName")} />
              {e("firstName") && <FieldError>{e("firstName")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("middleName")}>
              <FieldLabel htmlFor="umiddleName">Middle name</FieldLabel>
              <Input id="umiddleName" value={middleName} onChange={(e) => onChange("middleName", e.target.value)} aria-invalid={!!e("middleName")} />
              {e("middleName") && <FieldError>{e("middleName")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("lastName")}>
              <FieldLabel htmlFor="ulastName">Last name</FieldLabel>
              <Input id="ulastName" value={lastName} onChange={(e) => onChange("lastName", e.target.value)} aria-invalid={!!e("lastName")} />
              {e("lastName") && <FieldError>{e("lastName")}</FieldError>}
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("email")}>
              <FieldLabel htmlFor="uemail">Email</FieldLabel>
              <Input id="uemail" type="text" inputMode="email" autoComplete="email" value={email} onChange={(e) => onChange("email", e.target.value)} aria-invalid={!!e("email")} />
              {e("email") && <FieldError>{e("email")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("phone")}>
              <FieldLabel htmlFor="uphone">Phone</FieldLabel>
              <Input id="uphone" type="text" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => onChange("phone", e.target.value)} aria-invalid={!!e("phone")} />
              {e("phone") && <FieldError>{e("phone")}</FieldError>}
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("gender")}>
              <FieldLabel>Gender</FieldLabel>
              <Select value={gender} onValueChange={(v) => onChange("gender", v)}>
                <SelectTrigger aria-invalid={!!e("gender")}>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="UNKNOWN">Prefer not to say</SelectItem>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  <SelectItem value="OTHER">Other</SelectItem>
                </SelectContent>
              </Select>
              {e("gender") && <FieldError>{e("gender")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("dateOfBirth")}>
              <FieldLabel htmlFor="udob">Date of birth</FieldLabel>
              <Input id="udob" type="date" value={dateOfBirth} onChange={(e) => onChange("dateOfBirth", e.target.value)} aria-invalid={!!e("dateOfBirth")} />
              {e("dateOfBirth") && <FieldError>{e("dateOfBirth")}</FieldError>}
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
