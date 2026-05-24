"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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

type PostOffice = {
  Name: string
  District: string
  State: string
  Block: string
  Pincode: string
}

type Props = {
  pincode: string
  city: string
  state: string
  address: string
  onChange: (field: string, value: string) => void
  errors?: Record<string, string>
}

export function EmployeeAddressForm({ pincode, city, state, address, onChange, errors = {} }: Props) {
  const e = (name: string) => errors[name] ?? undefined
  const [pincodeLoading, setPincodeLoading] = useState(false)
  const [pincodeOptions, setPincodeOptions] = useState<PostOffice[]>([])
  const [pincodeError, setPincodeError] = useState<string | null>(null)

  async function handlePincodeBlur(value: string) {
    const trimmed = value.trim()
    if (!/^\d{6}$/.test(trimmed)) return

    setPincodeLoading(true)
    setPincodeError(null)
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 8000)
      const res = await fetch(`/api/admin/pincode?pincode=${encodeURIComponent(trimmed)}`, {
        signal: controller.signal,
      })
      clearTimeout(timeoutId)

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`)
      }
      const contentType = res.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(`Unexpected response type: ${contentType}`)
      }
      const data = await res.json()
      if (data?.[0]?.Status === "Success" && data[0].PostOffice?.length > 0) {
        const offices: PostOffice[] = data[0].PostOffice
        setPincodeOptions(offices)

        const first = offices[0]
        const autoState = titleCase(first.State || "")
        onChange("state", autoState)
        onChange("pincode", trimmed)

        if (offices.length === 1) {
          const autoCity = titleCase(first.Name || "")
          onChange("city", autoCity)
          onChange("address", `${autoCity}, ${autoState}, ${trimmed}`)
        }
      } else if (data?.[0]?.Status === "Error") {
        setPincodeOptions([])
        setPincodeError(data[0].Message || "No areas found for this pincode")
      } else {
        setPincodeOptions([])
        setPincodeError("No areas found for this pincode")
      }
    } catch (err) {
      console.error("[pincode fetch error]", err)
      if (err instanceof DOMException && err.name === "AbortError") {
        setPincodeError("Pincode lookup timed out. Please check your connection and try again.")
      } else if (err instanceof TypeError) {
        setPincodeError("Network error. Please check your internet connection.")
      } else {
        setPincodeError(err instanceof Error ? err.message : "Failed to fetch pincode data")
      }
    } finally {
      setPincodeLoading(false)
    }
  }

  function handleAreaSelect(value: string) {
    const office = pincodeOptions.find((o) => o.Name === value)
    if (office) {
      const autoCity = titleCase(office.Name)
      const autoState = titleCase(office.State || "")
      onChange("city", autoCity)
      onChange("state", autoState)
      onChange("address", `${autoCity}, ${autoState}, ${office.Pincode}`)
    }
  }

  function handleBlur(field: string, value: string) {
    onChange(field, titleCase(value))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Address</CardTitle>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field data-invalid={!!e("pincode")}>
              <FieldLabel htmlFor="dpincode">Pincode</FieldLabel>
              <Input
                id="dpincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(ev) => onChange("pincode", ev.target.value)}
                onBlur={(ev) => handlePincodeBlur(ev.target.value)}
                placeholder="713212"
                aria-invalid={!!e("pincode")}
                disabled={pincodeLoading}
              />
              {pincodeError && <FieldError>{pincodeError}</FieldError>}
              {e("pincode") && <FieldError>{e("pincode")}</FieldError>}
            </Field>
          {pincodeOptions.length > 1 && (
            <Field>
              <FieldLabel>Select Area</FieldLabel>
              <Select onValueChange={handleAreaSelect}>
                <SelectTrigger>
                  <SelectValue placeholder={`${pincodeOptions.length} areas found - select one`} />
                </SelectTrigger>
                <SelectContent>
                  {pincodeOptions.map((o) => (
                    <SelectItem key={o.Name} value={o.Name}>
                      {o.Name} ({o.District}, {o.Block})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">Or type manually below</p>
            </Field>
          )}
          <div className="grid grid-cols-2 gap-2">
            <Field data-invalid={!!e("city")}>
              <FieldLabel htmlFor="dcity">City</FieldLabel>
              <Input id="dcity" value={city} onChange={(ev) => onChange("city", ev.target.value)} onBlur={(ev) => handleBlur("city", ev.target.value)} placeholder="Mumbai" aria-invalid={!!e("city")} />
              {e("city") && <FieldError>{e("city")}</FieldError>}
            </Field>
            <Field data-invalid={!!e("state")}>
              <FieldLabel htmlFor="dstate">State</FieldLabel>
              <Input id="dstate" value={state} onChange={(ev) => onChange("state", ev.target.value)} onBlur={(ev) => handleBlur("state", ev.target.value)} placeholder="Maharashtra" aria-invalid={!!e("state")} />
              {e("state") && <FieldError>{e("state")}</FieldError>}
            </Field>
          </div>
          <Field data-invalid={!!e("address")}>
            <FieldLabel htmlFor="daddress">Address</FieldLabel>
            <Input id="daddress" value={address} onChange={(ev) => onChange("address", ev.target.value)} onBlur={(ev) => handleBlur("address", ev.target.value)} placeholder="Full address" aria-invalid={!!e("address")} />
            {e("address") && <FieldError>{e("address")}</FieldError>}
          </Field>
        </FieldGroup>
      </CardContent>
    </Card>
  )
}
