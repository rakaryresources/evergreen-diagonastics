import { prisma } from "@/lib/db"
import { DataTable } from "@/components/admin/data-table"
import { AddCategoryDialog } from "@/components/admin/add-category-dialog"
import { columns } from "@/components/admin/categories-columns"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

export const metadata = {
  title: "Categories | Evergreen Diagnostic & Polyclinic Admin",
}

export default async function CategoriesPage() {
  const categories = await prisma.testCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  })

  const clinicCategories = categories.filter((c) => c.type === "CLINIC")
  const diagnosticsCategories = categories.filter((c) => c.type === "DIAGNOSTICS")

  const data = categories.map((c) => ({
    id: c.id,
    name: c.name,
    type: c.type,
    sortOrder: c.sortOrder,
  }))

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Categories</h1>
          <p className="text-sm text-muted-foreground">
            {categories.length} categor{categories.length !== 1 ? "ies" : "y"} available.
          </p>
        </div>
        <AddCategoryDialog />
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-2">
          <TabsTrigger value="all">All ({categories.length})</TabsTrigger>
          <TabsTrigger value="clinic">Clinic-based ({clinicCategories.length})</TabsTrigger>
          <TabsTrigger value="diagnostics">Diagnostics ({diagnosticsCategories.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <DataTable
            columns={columns}
            data={data}
            filterColumn="name"
            filterPlaceholder="Filter by name..."
          />
        </TabsContent>

        <TabsContent value="clinic">
          <DataTable
            columns={columns}
            data={data.filter((c) => c.type === "CLINIC")}
            filterColumn="name"
            filterPlaceholder="Filter by name..."
          />
        </TabsContent>

        <TabsContent value="diagnostics">
          <DataTable
            columns={columns}
            data={data.filter((c) => c.type === "DIAGNOSTICS")}
            filterColumn="name"
            filterPlaceholder="Filter by name..."
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
