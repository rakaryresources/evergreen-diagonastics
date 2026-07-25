"use client"

import { DataTable } from "./data-table"
import { getTestsColumns, type CategoryOption, type TestRow } from "./tests-columns"

interface TestsDataTableProps {
  data: TestRow[]
  categories: CategoryOption[]
}

export function TestsDataTable({ data, categories }: TestsDataTableProps) {
  return (
    <DataTable
      columns={getTestsColumns(categories)}
      data={data}
      filterColumn="name"
      filterPlaceholder="Filter by name..."
    />
  )
}
