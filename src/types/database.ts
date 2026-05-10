export type BillingTargetType = "CUSTOMER" | "FAMILY" | "BUSINESS";

export type EmployeeRole =
  | "RECEPTIONIST"
  | "BILLING"
  | "PHLEBOTOMIST"
  | "TECHNICIAN"
  | "DOCTOR"
  | "MANAGER";

export type EmployeeStatusType = "ACTIVE" | "SUSPENDED" | "TERMINATED";

export type CustomerStatus = "ACTIVE" | "INACTIVE" | "BLOCKED" | "DECEASED";

export interface CustomerName {
  firstName: string;
  middleName?: string | null;
  lastName: string;
}

export interface CustomerSummary extends CustomerName {
  id: string;
  customerCode: string;
  phone: string;
  status: CustomerStatus;
  familyId?: string | null;
  businessId?: string | null;
}

export interface FamilySummary {
  id: string;
  familyCode: string;
  displayName: string;
  primaryCustomerId?: string | null;
}

export interface BusinessSummary {
  id: string;
  businessCode: string;
  name: string;
  contactPhone?: string | null;
  isActive: boolean;
}

export interface EmployeeSummary extends CustomerName {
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
  customerId?: string | null;
  familyId?: string | null;
  businessId?: string | null;
  patientCustomerId?: string | null;
  totalAmount: string;
  paidAmount: string;
  balanceAmount: string;
  status: string;
  paymentStatus: string;
}
