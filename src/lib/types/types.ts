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

export type UserSummary = {
  id: string
  customerCode: string
  firstName: string
  middleName: string | null
  lastName: string
  phone: string
  email: string | null
  status: "ACTIVE" | "SUSPENDED"
  createdAt: string
}

export type UserFull = {
  id: string
  customerCode: string
  firstName: string
  middleName: string | null
  lastName: string
  gender: string
  dateOfBirth: string | null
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

export type UserStatusFilter = "ALL" | "ACTIVE" | "SUSPENDED"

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
    customerId: string
    customer: {
      id: string
      customerCode: string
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
  customers: Array<{
    id: string
    customerCode: string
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

export type PhoneCheckExistingCustomer = {
  id: string
  customerCode: string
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
  customers: PhoneCheckExistingCustomer[]
  hasFamily: boolean
  familyId: string | null
  familyCode: string | null
  familyDisplayName: string | null
}
