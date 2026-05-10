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
    city: string | null
    address: string | null
    houseNo: string | null
    whatsappNo: string | null
  } | null
  compensation: {
    id: string
    basicSalary: string | null
    directAllowance: string | null
    travellingAllowance: string | null
    esiNo: string | null
    pfNo: string | null
    mediclaimNo: string | null
    otherBenefits: string | null
    paymentMode: string | null
    bankName: string | null
    accountNumber: string | null
    ifscCode: string | null
  } | null
  documents: Array<{
    id: string
    type: string
    url: string | null
  }>
}

export type Credentials = {
  email: string
  password: string
}

export type StatusFilter = "ALL" | "ACTIVE" | "SUSPENDED"
