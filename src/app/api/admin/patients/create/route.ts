import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/db"
import { requireAdminFromRequest } from "@/lib/auth/rbac"
import { generateUniqueCode, PREFIX_PATIENT, PREFIX_FAMILY } from "@/lib/id-generator"
import { checkEmailConflict, formatEmailConflictError } from "@/lib/auth/email-conflict"

type FamilyRole = "HEAD" | "SPOUSE" | "CHILD" | "PARENT" | "GUARDIAN" | "OTHER"

const VALID_ROLES: FamilyRole[] = ["HEAD", "SPOUSE", "CHILD", "PARENT", "GUARDIAN", "OTHER"]

export async function POST(request: NextRequest) {
  let auth
  try {
    auth = requireAdminFromRequest(request)
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
  }

  let body
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }
  const {
    firstName,
    middleName,
    lastName,
    email,
    phone,
    gender,
    familyAction,
    familyRole,
    useExistingAddressFrom,
    addressLine1,
    addressLine2,
    city,
    state,
    postalCode,
  } = body

  if (!firstName || !lastName || !phone) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  try {
  if (email) {
    const emailCheck = await checkEmailConflict(email, { excludeRole: "patient" })
    if (emailCheck.conflict) {
      return NextResponse.json(
        { error: formatEmailConflictError(emailCheck.entityType) },
        { status: 409 },
      )
    }
  }

  const employeeRecord = await prisma.employee.findFirst({
    where: { userId: auth.auth.id },
  })

  let resolvedAddress = {
    addressLine1: addressLine1 || null,
    addressLine2: addressLine2 || null,
    city: city || null,
    state: state || null,
    postalCode: postalCode || null,
  }

  if (useExistingAddressFrom) {
    const sourcePatient = await prisma.patient.findUnique({
      where: { id: useExistingAddressFrom },
      select: {
        addressLine1: true,
        addressLine2: true,
        city: true,
        state: true,
        postalCode: true,
      },
    })
    if (sourcePatient && sourcePatient.addressLine1) {
      resolvedAddress = {
        addressLine1: sourcePatient.addressLine1,
        addressLine2: sourcePatient.addressLine2,
        city: sourcePatient.city,
        state: sourcePatient.state,
        postalCode: sourcePatient.postalCode,
      }
    }
  }

  const patientCode = await generateUniqueCode(
    PREFIX_PATIENT,
    (code) => prisma.patient.findUnique({ where: { patientCode: code } }),
  )

  const validGenders = ["MALE", "FEMALE", "OTHER", "UNKNOWN"] as const
  const safeGender = validGenders.includes(gender as (typeof validGenders)[number])
    ? (gender as (typeof validGenders)[number])
    : "UNKNOWN"

  let patient
  try {
    patient = await prisma.patient.create({
      data: {
        patientCode,
        firstName,
        middleName: middleName || null,
        lastName,
        email: email || null,
        phone,
        gender: safeGender,
        userId: null,
        status: "ACTIVE",
        addressLine1: resolvedAddress.addressLine1,
        addressLine2: resolvedAddress.addressLine2,
        city: resolvedAddress.city,
        state: resolvedAddress.state,
        postalCode: resolvedAddress.postalCode,
        registeredById: employeeRecord?.id ?? null,
      },
    })
  } catch (dbError: any) {
    throw dbError
  }

  let familyLinked = false
  let familyName: string | null = null

  if (familyAction === "join" && familyRole && VALID_ROLES.includes(familyRole as FamilyRole)) {
    const existingPatients = await prisma.patient.findMany({
      where: {
        phone,
        id: { not: patient.id },
        deletedAt: null,
      },
      include: { familyMembers: true },
    })

    if (existingPatients.length > 0) {
      let existingFamilyId: string | null = null

      for (const ep of existingPatients) {
        if (ep.familyMembers.length > 0) {
          existingFamilyId = ep.familyMembers[0].familyId
          break
        }
      }

      if (!existingFamilyId) {
        const newFamilyCode = await generateUniqueCode(
          PREFIX_FAMILY,
          (code) => prisma.family.findUnique({ where: { familyCode: code } }),
        )

        const familyNameStr = `${existingPatients[0].lastName} Family`
        const newFamily = await prisma.family.create({
          data: {
            familyCode: newFamilyCode,
            displayName: familyNameStr,
            createdByEmployeeId: employeeRecord?.id ?? null,
          },
        })
        existingFamilyId = newFamily.id
        familyName = familyNameStr

        const headPatient = existingPatients[0]
        await prisma.familyMember.create({
          data: {
            familyId: existingFamilyId,
            patientId: headPatient.id,
            role: "HEAD",
            addedByEmployeeId: employeeRecord?.id ?? null,
          },
        })

        for (let i = 1; i < existingPatients.length; i++) {
          const alreadyLinked = await prisma.familyMember.findUnique({
            where: {
              familyId_patientId: { familyId: existingFamilyId, patientId: existingPatients[i].id },
            },
          }).catch(() => null)

          if (!alreadyLinked) {
            await prisma.familyMember.create({
              data: {
                familyId: existingFamilyId,
                patientId: existingPatients[i].id,
                role: "OTHER",
                addedByEmployeeId: employeeRecord?.id ?? null,
              },
            })
          }
        }
      } else {
        const family = await prisma.family.findUnique({ where: { id: existingFamilyId } })
        if (family) familyName = family.displayName
      }

      const alreadyLinked = await prisma.familyMember.findUnique({
        where: {
          familyId_patientId: { familyId: existingFamilyId!, patientId: patient.id },
        },
      }).catch(() => null)

      if (!alreadyLinked) {
        await prisma.familyMember.create({
          data: {
            familyId: existingFamilyId!,
            patientId: patient.id,
            role: familyRole as FamilyRole,
            addedByEmployeeId: employeeRecord?.id ?? null,
          },
        })
      }

      familyLinked = true
    }
  }

  const fullPatient = await prisma.patient.findUnique({
    where: { id: patient.id },
    include: {
      familyMembers: {
        select: {
          id: true,
          role: true,
          family: { select: { id: true, familyCode: true, displayName: true } },
        },
      },
    },
  })

  return NextResponse.json({
    patient: {
      id: patient.id,
      patientCode: patient.patientCode,
      firstName: patient.firstName,
      middleName: patient.middleName,
      lastName: patient.lastName,
      email: patient.email,
      phone: patient.phone,
      status: patient.status,
      createdAt: patient.createdAt,
      families: fullPatient?.familyMembers ?? [],
    },
    familyLinked,
    familyName,
  })
  } catch (err: any) {
    console.error("[admin/patients/create] Error:", err)
    return NextResponse.json(
      { error: err?.message ?? "Failed to create patient" },
      { status: 500 },
    )
  }
}