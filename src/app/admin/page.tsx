import { prisma } from "@/lib/db"
import { EnquiriesChart } from "@/components/admin/enquiries-chart"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata = {
  title: "Admin Dashboard | Evergreen Diagnostic & Polyclinic",
}

export default async function AdminPage() {
  const [inquiries, doctors, tests] = await Promise.all([
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.doctor.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.test.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ])

  const totalInquiries = inquiries.length
  const newInquiries = inquiries.filter((i) => i.status === "NEW").length
  const bookedInquiries = inquiries.filter((i) => i.status === "BOOKED").length

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of enquiries, doctors and tests.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{totalInquiries}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              New
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{newInquiries}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Booked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{bookedInquiries}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Doctors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{doctors.length}</p>
          </CardContent>
        </Card>
      </div>

      <EnquiriesChart
        inquiries={inquiries.map((i) => ({
          id: i.id,
          status: i.status,
          createdAt: i.createdAt,
        }))}
        totals={{
          enquiries: totalInquiries,
          new: newInquiries,
          booked: bookedInquiries,
        }}
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Active Lab Tests
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{tests.length}</p>
        </CardContent>
      </Card>
    </div>
  )
}