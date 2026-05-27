"use client"

import { use } from "react"
import { BusinessEmployeeDetailView } from "@/components/business-employees/business-employee-detail-view"

export default function BusinessEmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)

  return <BusinessEmployeeDetailView employeeId={id} />
}
