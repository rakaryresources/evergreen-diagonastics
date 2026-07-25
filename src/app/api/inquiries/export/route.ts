import { NextResponse } from "next/server"
import { headers } from "next/headers"
import * as XLSX from "xlsx"
import { prisma } from "@/lib/db"
import { auth } from "@/lib/auth"

export const runtime = "nodejs"

function fmtDate(d: Date | null) {
  if (!d) return ""
  return new Date(d).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
}

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  // Export every inquiry — no status/date filters.
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  })

  const workbookRows = inquiries.map((inquiry) => ({
    ID: inquiry.id,
    "Full Name": inquiry.fullName,
    Phone: inquiry.phone,
    Email: inquiry.email || "",
    "Membership ID": inquiry.membershipId ?? "",
    "Service Interest": inquiry.serviceInterest,
    "Preferred Channel": inquiry.preferredChannel,
    "Preferred Date": fmtDate(inquiry.preferredDate),
    Message: inquiry.message ?? "",
    Status: inquiry.status,
    "Created At": fmtDate(inquiry.createdAt),
    "Updated At": fmtDate(inquiry.updatedAt),
  }))

  const worksheet = XLSX.utils.json_to_sheet(workbookRows, {
    header: [
      "ID",
      "Full Name",
      "Phone",
      "Email",
      "Membership ID",
      "Service Interest",
      "Preferred Channel",
      "Preferred Date",
      "Message",
      "Status",
      "Created At",
      "Updated At",
    ],
  })
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Inquiries")

  const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" })
  const stamp = new Date().toISOString().slice(0, 10)

  return new NextResponse(Buffer.from(buffer), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="evergreen-inquiries-${stamp}.xlsx"`,
      "Cache-Control": "no-store",
    },
  })
}
