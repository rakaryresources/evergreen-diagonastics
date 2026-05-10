import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel, FieldSeparator, FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type Props = {
  basicSalary: string
  directAllowance: string
  travellingAllowance: string
  esiNo: string
  pfNo: string
  mediclaimNo: string
  otherBenefits: string
  paymentMode: string
  bankName: string
  accountNumber: string
  ifscCode: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeeCompensationForm({
  basicSalary, directAllowance, travellingAllowance,
  esiNo, pfNo, mediclaimNo, otherBenefits,
  paymentMode, bankName, accountNumber, ifscCode, onChange, errors = {},
}: Props) {
  const e = (name: string) => errors[name] ?? undefined

  return (
    <Card>
      <CardHeader>
        <CardTitle>Compensation & Bank</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!e("basicSalary")}>
              <FieldLabel htmlFor="dbasic">Basic salary</FieldLabel>
              <Input id="dbasic" type="number" value={basicSalary} onChange={(e) => onChange("basicSalary", e.target.value)} placeholder="30000" aria-invalid={!!e("basicSalary")} />
              {e("basicSalary") && <FieldError>{e("basicSalary")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("directAllowance")}>
              <FieldLabel htmlFor="dda">Direct Allowance</FieldLabel>
              <Input id="dda" type="number" value={directAllowance} onChange={(e) => onChange("directAllowance", e.target.value)} placeholder="5000" aria-invalid={!!e("directAllowance")} />
              {e("directAllowance") && <FieldError>{e("directAllowance")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("travellingAllowance")}>
              <FieldLabel htmlFor="dta">Travelling Allowance</FieldLabel>
              <Input id="dta" type="number" value={travellingAllowance} onChange={(e) => onChange("travellingAllowance", e.target.value)} placeholder="3000" aria-invalid={!!e("travellingAllowance")} />
              {e("travellingAllowance") && <FieldError>{e("travellingAllowance")}</FieldError>}
            </Field>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Field data-invalid={!!e("esiNo")}>
              <FieldLabel htmlFor="desi">ESI No</FieldLabel>
              <Input id="desi" value={esiNo} onChange={(e) => onChange("esiNo", e.target.value)} placeholder="ESI-123" aria-invalid={!!e("esiNo")} />
              {e("esiNo") && <FieldError>{e("esiNo")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("pfNo")}>
              <FieldLabel htmlFor="dpf">PF No</FieldLabel>
              <Input id="dpf" value={pfNo} onChange={(e) => onChange("pfNo", e.target.value)} placeholder="PF-456" aria-invalid={!!e("pfNo")} />
              {e("pfNo") && <FieldError>{e("pfNo")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("mediclaimNo")}>
              <FieldLabel htmlFor="dmediclaim">Mediclaim No</FieldLabel>
              <Input id="dmediclaim" value={mediclaimNo} onChange={(e) => onChange("mediclaimNo", e.target.value)} placeholder="MC-789" aria-invalid={!!e("mediclaimNo")} />
              {e("mediclaimNo") && <FieldError>{e("mediclaimNo")}</FieldError>}
            </Field>
          </div>
          <Field data-invalid={!!e("otherBenefits")}>
            <FieldLabel htmlFor="dbenefits">Other benefits</FieldLabel>
            <Input id="dbenefits" value={otherBenefits} onChange={(e) => onChange("otherBenefits", e.target.value)} placeholder="e.g. Health insurance" aria-invalid={!!e("otherBenefits")} />
            {e("otherBenefits") && <FieldError>{e("otherBenefits")}</FieldError>}
          </Field>
          <FieldSeparator>Bank Details</FieldSeparator>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("paymentMode")}>
              <FieldLabel>Payment mode</FieldLabel>
              <Select value={paymentMode} onValueChange={(v) => onChange("paymentMode", v)}>
                <SelectTrigger aria-invalid={!!e("paymentMode")}>
                  <SelectValue placeholder="Select mode" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CASH">Cash</SelectItem>
                  <SelectItem value="BANK">Bank</SelectItem>
                </SelectContent>
              </Select>
              {e("paymentMode") && <FieldError>{e("paymentMode")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("bankName")}>
              <FieldLabel htmlFor="dbank">Bank name</FieldLabel>
              <Input id="dbank" value={bankName} onChange={(e) => onChange("bankName", e.target.value)} placeholder="SBI" aria-invalid={!!e("bankName")} />
              {e("bankName") && <FieldError>{e("bankName")}</FieldError>}
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("accountNumber")}>
              <FieldLabel htmlFor="dacno">Account No</FieldLabel>
              <Input id="dacno" value={accountNumber} onChange={(e) => onChange("accountNumber", e.target.value)} placeholder="1234567890" aria-invalid={!!e("accountNumber")} />
              {e("accountNumber") && <FieldError>{e("accountNumber")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("ifscCode")}>
              <FieldLabel htmlFor="difsc">IFSC</FieldLabel>
              <Input id="difsc" value={ifscCode} onChange={(e) => onChange("ifscCode", e.target.value)} placeholder="SBIN0001234" aria-invalid={!!e("ifscCode")} />
              {e("ifscCode") && <FieldError>{e("ifscCode")}</FieldError>}
            </Field>
          </div>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
