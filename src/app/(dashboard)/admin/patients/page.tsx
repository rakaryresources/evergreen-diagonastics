import { PatientList } from "@/components/patients/patient-list"

export default function PatientsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Patient Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Add, activate, or suspend patient accounts.
        </p>
      </div>
      <PatientList />
    </div>
  )
}
