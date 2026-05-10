import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { createClient } from "@/lib/supabase/server"

function calculateAge(dob: Date): number {
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const m = today.getMonth() - dob.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--
  return age
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user || user.user_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const employee = await prisma.employee.findUnique({
    where: { id },
    include: {
      address: true,
      compensation: true,
      documents: true,
    },
  })

  if (!employee) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  return NextResponse.json({
    employee: {
      ...employee,
      basicSalary: employee.compensation?.basicSalary?.toString() ?? null,
      directAllowance: employee.compensation?.directAllowance?.toString() ?? null,
      travellingAllowance: employee.compensation?.travellingAllowance?.toString() ?? null,
      createdAt: employee.createdAt.toISOString(),
      updatedAt: employee.updatedAt.toISOString(),
      dateOfBirth: employee.dateOfBirth?.toISOString() ?? null,
      approvedAt: employee.approvedAt?.toISOString() ?? null,
      deletedAt: employee.deletedAt?.toISOString() ?? null,
    },
  })
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user || user.user_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const existing = await prisma.employee.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  const body = await request.json()
  const {
    title, firstName, middleName, lastName, gender, dateOfBirth, bloodGroup,
    city, address, houseNo, whatsappNo,
    basicSalary, directAllowance, travellingAllowance, esiNo, pfNo, mediclaimNo,
    otherBenefits, paymentMode, bankName, accountNumber, ifscCode,
    offerLetter, joiningLetter, experienceLetter,
  } = body

  const parsedDob = dateOfBirth ? new Date(dateOfBirth) : null
  const age = parsedDob ? calculateAge(parsedDob) : null

  await prisma.$transaction(async (tx) => {
    await tx.employee.update({
      where: { id },
      data: {
        title: title ?? null,
        firstName: firstName ?? undefined,
        middleName: middleName ?? null,
        lastName: lastName ?? undefined,
        gender: gender ?? undefined,
        dateOfBirth: parsedDob,
        age,
        bloodGroup: bloodGroup ?? null,
      },
    })

    await tx.employeeAddress.upsert({
      where: { employeeId: id },
      create: {
        employeeId: id,
        city: city ?? null,
        address: address ?? null,
        houseNo: houseNo ?? null,
        whatsappNo: whatsappNo ?? null,
      },
      update: {
        city: city ?? null,
        address: address ?? null,
        houseNo: houseNo ?? null,
        whatsappNo: whatsappNo ?? null,
      },
    })

    await tx.employeeCompensation.upsert({
      where: { employeeId: id },
      create: {
        employeeId: id,
        basicSalary: basicSalary ?? null,
        directAllowance: directAllowance ?? null,
        travellingAllowance: travellingAllowance ?? null,
        esiNo: esiNo ?? null,
        pfNo: pfNo ?? null,
        mediclaimNo: mediclaimNo ?? null,
        otherBenefits: otherBenefits ?? null,
        paymentMode: paymentMode ?? null,
        bankName: bankName ?? null,
        accountNumber: accountNumber ?? null,
        ifscCode: ifscCode ?? null,
      },
      update: {
        basicSalary: basicSalary ?? null,
        directAllowance: directAllowance ?? null,
        travellingAllowance: travellingAllowance ?? null,
        esiNo: esiNo ?? null,
        pfNo: pfNo ?? null,
        mediclaimNo: mediclaimNo ?? null,
        otherBenefits: otherBenefits ?? null,
        paymentMode: paymentMode ?? null,
        bankName: bankName ?? null,
        accountNumber: accountNumber ?? null,
        ifscCode: ifscCode ?? null,
      },
    })

    await tx.employeeDocument.deleteMany({ where: { employeeId: id } })

    if (offerLetter) {
      await tx.employeeDocument.create({ data: { employeeId: id, type: "OFFER_LETTER", url: offerLetter } })
    }
    if (joiningLetter) {
      await tx.employeeDocument.create({ data: { employeeId: id, type: "JOINING_LETTER", url: joiningLetter } })
    }
    if (experienceLetter) {
      await tx.employeeDocument.create({ data: { employeeId: id, type: "EXPERIENCE_LETTER", url: experienceLetter } })
    }
  })

  return NextResponse.json({ success: true })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user || user.user_metadata?.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  const { id } = await params

  const existing = await prisma.employee.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: "Employee not found" }, { status: 404 })
  }

  await prisma.$transaction(async (tx) => {
    await tx.employeeAddress.deleteMany({ where: { employeeId: id } })
    await tx.employeeCompensation.deleteMany({ where: { employeeId: id } })
    await tx.employeeDocument.deleteMany({ where: { employeeId: id } })
    await tx.employee.delete({ where: { id } })
  })

  return NextResponse.json({ success: true })
}
