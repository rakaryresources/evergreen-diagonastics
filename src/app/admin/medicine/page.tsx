import { prisma } from "@/lib/db"
import { DataTable } from "@/components/admin/data-table"
import { AddMedicineDialog } from "@/components/admin/add-medicine-dialog"
import { columns } from "@/components/admin/medicine-columns"

export const metadata = {
  title: "Medicine | Evergreen Diagnostic & Polyclinic Admin",
}

export default async function MedicinePage() {
  let medicines: { id: string; name: string; description: string; price: number; stock: number; sortOrder: number }[] = []

  try {
    medicines = await prisma.medicine.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    })
  } catch {
    // Table may not exist yet; render empty state gracefully
  }

  const data = medicines.map((m) => ({
    id: m.id,
    name: m.name,
    description: m.description,
    price: m.price,
    stock: m.stock,
    sortOrder: m.sortOrder,
  }))

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Medicine</h1>
          <p className="text-sm text-muted-foreground">
            {data.length} medicine{data.length !== 1 ? "s" : ""} in the catalog.
          </p>
        </div>
        <AddMedicineDialog />
      </div>
      <DataTable
        columns={columns}
        data={data}
        filterColumn="name"
        filterPlaceholder="Filter by name..."
      />
    </div>
  )
}
