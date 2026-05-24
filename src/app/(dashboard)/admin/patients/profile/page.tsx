import { PatientProfileGrid } from "@/components/patients/patient-profile-grid"

export default function PatientsProfilePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Patient Profiles</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Browse patient profiles in a card layout.
        </p>
      </div>
      <PatientProfileGrid />
    </div>
  )
}
