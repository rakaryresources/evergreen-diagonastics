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
  title: string
  firstName: string
  middleName: string
  lastName: string
  gender: string
  dateOfBirth: string
  bloodGroup: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeePersonalForm({
  title, firstName, middleName, lastName,
  gender, dateOfBirth, bloodGroup, onChange, errors = {},
}: Props) {
  const e = (name: string) => errors[name] ?? undefined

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
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Input id="title" value={title} onChange={(e) => onChange("title", e.target.value)} placeholder="e.g. Dr." aria-invalid={!!e("title")} />
              {e("title") && <FieldError>{e("title")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("firstName")}>
              <FieldLabel htmlFor="dfirstName">First name</FieldLabel>
              <Input id="dfirstName" value={firstName} onChange={(e) => onChange("firstName", e.target.value)} required aria-invalid={!!e("firstName")} />
              {e("firstName") && <FieldError>{e("firstName")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("middleName")}>
              <FieldLabel htmlFor="dmiddleName">Middle name</FieldLabel>
              <Input id="dmiddleName" value={middleName} onChange={(e) => onChange("middleName", e.target.value)} aria-invalid={!!e("middleName")} />
              {e("middleName") && <FieldError>{e("middleName")}</FieldError>}
            </Field>
          </div>
          <Field data-invalid={!!e("lastName")}>
            <FieldLabel htmlFor="dlastName">Last name</FieldLabel>
            <Input id="dlastName" value={lastName} onChange={(e) => onChange("lastName", e.target.value)} required aria-invalid={!!e("lastName")} />
            {e("lastName") && <FieldError>{e("lastName")}</FieldError>}
          </Field>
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
              <FieldLabel htmlFor="dblood">Blood group</FieldLabel>
              <Input id="dblood" value={bloodGroup} onChange={(e) => onChange("bloodGroup", e.target.value)} placeholder="A+" aria-invalid={!!e("bloodGroup")} />
              {e("bloodGroup") && <FieldError>{e("bloodGroup")}</FieldError>}
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
