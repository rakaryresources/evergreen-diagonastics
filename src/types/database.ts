export type BillingTargetType = "PATIENT" | "FAMILY" | "BUSINESS";

export type EmployeeRole =
  | "RECEPTIONIST"
  | "BILLING"
  | "PHLEBOTOMIST"
  | "TECHNICIAN"
  | "DOCTOR"
  | "MANAGER";

export type EmployeeStatusType = "ACTIVE" | "SUSPENDED" | "TERMINATED";

export type PatientStatus = "ACTIVE" | "SUSPENDED";

export interface PatientName {
  firstName: string;
  middleName?: string | null;
  lastName: string;
}

export interface PatientSummary extends PatientName {
  id: string;
  patientCode: string;
  phone: string;
  status: PatientStatus;
  familyId?: string | null;
  businessId?: string | null;
}

export interface FamilySummary {
  id: string;
  familyCode: string;
  displayName: string;
  primaryPatientId?: string | null;
}

export interface BusinessSummary {
  id: string;
  businessCode: string;
  name: string;
  contactPhone?: string | null;
  isActive: boolean;
}

export interface EmployeeSummary extends PatientName {
  id: string;
  phone: String;
  email?: string | null;
  role: EmployeeRole;
  status: EmployeeStatusType;
}

export interface BillSummary {
  id: string;
  billNumber: string;
  targetType: BillingTargetType;
  patientId?: string | null;
  familyId?: string | null;
  businessId?: string | null;
  totalAmount: string;
  paidAmount: string;
  balanceAmount: string;
  status: string;
  paymentStatus: string;
}
