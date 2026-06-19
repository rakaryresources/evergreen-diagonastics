import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/db"
import { AdminDashboard } from "@/components/admin/admin-dashboard"

export const metadata = {
  title: "Admin Dashboard | Evergreen",
}

export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect("/login")
  }

  const [inquiries, doctors, tests] = await Promise.all([
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.doctor.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
    prisma.test.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ])

  const totalInquiries = inquiries.length
  const newInquiries = inquiries.filter((i) => i.status === "NEW").length
  const bookedInquiries = inquiries.filter((i) => i.status === "BOOKED").length

  return (
    <AdminDashboard
      user={session.user}
      inquiries={inquiries.map((i) => ({
        id: i.id,
        fullName: i.fullName,
        phone: i.phone,
        email: i.email,
        serviceInterest: i.serviceInterest,
        preferredChannel: i.preferredChannel,
        preferredDate: i.preferredDate,
        message: i.message,
        status: i.status,
        createdAt: i.createdAt,
      }))}
      doctors={doctors.map((d) => ({
        id: d.id,
        name: d.name,
        specialty: d.specialty,
        experience: d.experience,
        description: d.description,
        image: d.image,
        sortOrder: d.sortOrder,
      }))}
      tests={tests.map((t) => ({
        id: t.id,
        name: t.name,
        details: t.details,
        category: t.category,
        sortOrder: t.sortOrder,
      }))}
      totalInquiries={totalInquiries}
      newInquiries={newInquiries}
      bookedInquiries={bookedInquiries}
    />
  )
}