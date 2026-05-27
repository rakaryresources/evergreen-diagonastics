export type EmployeeSummary = {
  id: string
  firstName: string
  middleName: string | null
  lastName: string
  phone: string
  email: string | null
  status: "ACTIVE" | "SUSPENDED" | "TERMINATED"
  createdAt: string
  approvedAt: string | null
}

export type EmployeeFull = {
  id: string
  title: string | null
  firstName: string
  middleName: string | null
  lastName: string
  gender: string
  dateOfBirth: string | null
  age: number | null
  bloodGroup: string | null
  phone: string
  email: string | null
  status: string
  createdAt: string
  address: {
    id: string
    pincode: string | null
    city: string | null
    state: string | null
    address: string | null
  } | null
}

export type Credentials = {
  email: string
  password: string
}

export type StatusFilter = "ALL" | "ACTIVE" | "SUSPENDED"

export type PatientSummary = {
  id: string
  patientCode: string
  firstName: string
  middleName: string | null
  lastName: string
  phone: string
  email: string | null
  status: "ACTIVE" | "SUSPENDED"
  createdAt: string
}

export type PatientFull = {
  id: string
  patientCode: string
  firstName: string
  middleName: string | null
  lastName: string
  gender: string
  dateOfBirth: string | null
  age: number | null
  phone: string
  email: string | null
  status: string
  createdAt: string
  addressLine1: string | null
  addressLine2: string | null
  city: string | null
  state: string | null
  postalCode: string | null
  families: Array<{
    id: string
    role: string
    family: {
      id: string
      familyCode: string
      displayName: string
    }
  }>
}

export type PatientStatusFilter = "ALL" | "ACTIVE" | "SUSPENDED"

export type FamilyWithMembers = {
  id: string
  familyCode: string
  displayName: string
  createdByEmployeeId: string | null
  createdAt: string
  updatedAt: string
  members: Array<{
    id: string
    role: string
    patientId: string
    patient: {
      id: string
      patientCode: string
      firstName: string
      middleName: string | null
      lastName: string
      phone: string
      email: string | null
      status: string
    }
  }>
}

export type DuplicatePhoneGroup = {
  phone: string
  count: number
  patients: Array<{
    id: string
    patientCode: string
    firstName: string
    middleName: string | null
    lastName: string
    phone: string
    email: string | null
    status: string
    createdAt: string
  }>
  hasFamily: boolean
  familyId: string | null
  familyCode: string | null
  familyDisplayName: string | null
}

export type FamilyRole = "HEAD" | "SPOUSE" | "CHILD" | "PARENT" | "GUARDIAN" | "OTHER"

export type PhoneCheckExistingPatient = {
  id: string
  patientCode: string
  firstName: string
  middleName: string | null
  lastName: string
  phone: string
  email: string | null
  gender: string
  status: string
  createdAt: string
  address: {
    addressLine1: string | null
    addressLine2: string | null
    city: string | null
    state: string | null
    postalCode: string | null
  } | null
}

export type PhoneCheckResult = {
  phone: string
  exists: boolean
  count: number
  patients: PhoneCheckExistingPatient[]
  hasFamily: boolean
  familyId: string | null
  familyCode: string | null
  familyDisplayName: string | null
}

export type BusinessType = "CORPORATE" | "INSURANCE" | "HOSPITAL" | "CLINIC" | "LAB" | "OTHER"

export type BusinessStatusFilter = "ALL" | "ACTIVE" | "INACTIVE"

export type BusinessSummary = {
  id: string
  businessCode: string
  name: string
  type: BusinessType
  contactPersonName: string | null
  contactPhone: string | null
  contactEmail: string | null
  isActive: boolean
  createdAt: string
}

export type BusinessFull = {
  id: string
  businessCode: string
  name: string
  type: BusinessType
  gstNumber: string | null
  contactPersonName: string | null
  contactPhone: string | null
  contactEmail: string | null
  billingAddress1: string | null
  billingAddress2: string | null
  city: string | null
  state: string | null
  postalCode: string | null
  creditLimit: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type BusinessEmployeeStatus = "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED"

export type BusinessEmployeeSummary = {
  id: string
  employeeCode: string | null
  firstName: string
  middleName: string | null
  lastName: string
  gender: string
  designation: string | null
  department: string | null
  age: number | null
  email: string | null
  status: BusinessEmployeeStatus
}

export type BusinessEmployeeFull = {
  id: string
  employeeCode: string | null
  firstName: string
  middleName: string | null
  lastName: string
  gender: string
  dateOfBirth: string | null
  age: number | null
  email: string | null
  designation: string | null
  department: string | null
  status: BusinessEmployeeStatus
  linkedPatientId: string | null
  createdAt: string
  updatedAt: string
  business: {
    id: string
    businessCode: string
    name: string
  }
}

export type BusinessEmployeeStatusFilter = "ALL" | "ACTIVE" | "INACTIVE" | "ON_LEAVE" | "TERMINATED"
