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
import { titleCase } from "@/lib/utils/title-case"

const TITLE_OPTIONS = ["Mr.", "Mrs.", "Ms.", "Miss", "Dr.", "Prof.", "Rev.", "Sir", "Madam"]
const BLOOD_GROUP_OPTIONS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]

type Props = {
  title: string
  firstName: string
  middleName: string
  lastName: string
  email: string
  phone: string
  gender: string
  dateOfBirth: string
  bloodGroup: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeePersonalForm({
  title, firstName, middleName, lastName, email, phone,
  gender, dateOfBirth, bloodGroup, onChange, errors = {},
}: Props) {
  const e = (name: string) => errors[name] ?? undefined

  function handleBlur(field: string, value: string) {
    onChange(field, titleCase(value))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Details</CardTitle>
        <CardDescription>Update the employee&apos;s personal information.</CardDescription>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!e("title")}>
              <FieldLabel>Title</FieldLabel>
              <Select value={title} onValueChange={(v) => onChange("title", v === "__none__" ? "" : v)}>
                <SelectTrigger aria-invalid={!!e("title")}>
                  <SelectValue placeholder="Select title" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">None</SelectItem>
                  {TITLE_OPTIONS.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {e("title") && <FieldError>{e("title")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("firstName")}>
              <FieldLabel htmlFor="dfirstName">First name</FieldLabel>
              <Input id="dfirstName" value={firstName} onChange={(e) => onChange("firstName", e.target.value)} onBlur={(e) => handleBlur("firstName", e.target.value)} aria-invalid={!!e("firstName")} />
              {e("firstName") && <FieldError>{e("firstName")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("middleName")}>
              <FieldLabel htmlFor="dmiddleName">Middle name</FieldLabel>
              <Input id="dmiddleName" value={middleName} onChange={(e) => onChange("middleName", e.target.value)} onBlur={(e) => handleBlur("middleName", e.target.value)} aria-invalid={!!e("middleName")} />
              {e("middleName") && <FieldError>{e("middleName")}</FieldError>}
            </Field>
          </div>
          <Field data-invalid={!!e("lastName")}>
            <FieldLabel htmlFor="dlastName">Last name</FieldLabel>
            <Input id="dlastName" value={lastName} onChange={(e) => onChange("lastName", e.target.value)} onBlur={(e) => handleBlur("lastName", e.target.value)} aria-invalid={!!e("lastName")} />
            {e("lastName") && <FieldError>{e("lastName")}</FieldError>}
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("email")}>
              <FieldLabel htmlFor="demail">Email</FieldLabel>
              <Input id="demail" type="email" value={email} onChange={(ev) => onChange("email", ev.target.value)} placeholder="john@example.com" aria-invalid={!!e("email")} />
              {e("email") && <FieldError>{e("email")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("phone")}>
              <FieldLabel htmlFor="dphone">Phone</FieldLabel>
              <Input id="dphone" type="tel" inputMode="numeric" value={phone} onChange={(ev) => onChange("phone", ev.target.value)} placeholder="9876543210" aria-invalid={!!e("phone")} />
              {e("phone") && <FieldError>{e("phone")}</FieldError>}
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-2">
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
              <FieldLabel htmlFor="ddob">Date of birth</FieldLabel>
              <Input id="ddob" type="date" value={dateOfBirth} onChange={(e) => onChange("dateOfBirth", e.target.value)} aria-invalid={!!e("dateOfBirth")} />
              {e("dateOfBirth") && <FieldError>{e("dateOfBirth")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("bloodGroup")}>
              <FieldLabel>Blood group</FieldLabel>
              <Select value={bloodGroup} onValueChange={(v) => onChange("bloodGroup", v === "__none__" ? "" : v)}>
                <SelectTrigger aria-invalid={!!e("bloodGroup")}>
                  <SelectValue placeholder="Select blood group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__none__">Unknown</SelectItem>
                  {BLOOD_GROUP_OPTIONS.map((bg) => (
                    <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {e("bloodGroup") && <FieldError>{e("bloodGroup")}</FieldError>}
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
