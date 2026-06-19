import { NextResponse } from "next/server"
import * as XLSX from "xlsx"
import { prisma } from "@/lib/db"

export const runtime = "nodejs"

export async function GET() {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  })

  const workbookRows = inquiries.map((inquiry) => ({
    ID: inquiry.id,
    Name: inquiry.fullName,
    Phone: inquiry.phone,
    Email: inquiry.email,
    Interest: inquiry.serviceInterest,
    Channel: inquiry.preferredChannel,
    PreferredDate: inquiry.preferredDate ? inquiry.preferredDate.toISOString() : "",
    Message: inquiry.message ?? "",
    Status: inquiry.status,
    CreatedAt: inquiry.createdAt.toISOString(),
  }))

  const worksheet = XLSX.utils.json_to_sheet(workbookRows)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, "Inquiries")

  const buffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" })

  return new NextResponse(Buffer.from(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": `attachment; filename="evergreen-inquiries.xlsx"`,
    },
  })
}