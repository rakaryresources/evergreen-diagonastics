import { prisma } from "@/lib/db"
import { TestsDataTable } from "@/components/admin/tests-table"
import { AddTestDialog } from "@/components/admin/add-test-dialog"
import { DIAGNOSTICS_CATEGORIES } from "@/lib/test-categories"

export const metadata = {
  title: "Diagnostics | Evergreen Diagnostic & Polyclinic Admin",
}

export default async function TestsPage() {
  const allTests = await prisma.test.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  })

  const tests = allTests.filter((t) => DIAGNOSTICS_CATEGORIES.has(t.category))

  const categories = await prisma.testCategory.findMany({
    where: { isActive: true, type: "DIAGNOSTICS" },
    orderBy: { sortOrder: "asc" },
  })

  const data = tests.map((t) => ({
    id: t.id,
    name: t.name,
    category: t.category,
    price: t.price,
    details: t.details,
    sortOrder: t.sortOrder,
  }))

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Diagnostics</h1>
          <p className="text-sm text-muted-foreground">
            {data.length} diagnostic test{data.length !== 1 ? "s" : ""} available.
          </p>
        </div>
        <AddTestDialog categories={categories} />
      </div>
      <TestsDataTable data={data} categories={categories} />
    </div>
  )
}
