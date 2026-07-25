import { prisma } from "@/lib/db"
import { AddDoctorDialog } from "@/components/admin/add-doctor-dialog"
import { EditDoctorDialog } from "@/components/admin/edit-doctor-dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { getCldImageUrl } from "next-cloudinary"
import { Trash2Icon, StethoscopeIcon, BanknoteIcon, Building2Icon, ClockIcon } from "lucide-react"
import { deleteDoctor } from "@/app/admin/actions"
import { DeleteDoctorButton } from "@/components/admin/delete-doctor-button"

export const metadata = {
  title: "Doctors | Evergreen Diagnostic & Polyclinic Admin",
}

export default async function DoctorsPage() {
  const doctors = await prisma.doctor.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  })

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Doctors</h1>
          <p className="text-sm text-muted-foreground">
            {doctors.length} doctor{doctors.length !== 1 ? "s" : ""} on the directory.
          </p>
        </div>
        <AddDoctorDialog />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {doctors.map((doctor) => {
          const avatarUrl = doctor.image
            ? getCldImageUrl({
                src: doctor.image,
                width: 128,
                height: 128,
                crop: { type: "fill", source: true, gravity: "face" },
              })
            : null

          return (
            <div
              key={doctor.id}
              className="group relative flex flex-col gap-4 rounded-2xl border bg-white p-5 transition-all duration-200 hover:shadow-[0_8px_28px_rgba(15,23,42,0.07)] hover:border-[#0078a3]/20"
            >
              <div className="flex items-start gap-4">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt={doctor.name}
                    className="size-16 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex size-16 items-center justify-center rounded-xl bg-muted text-xl font-semibold text-muted-foreground">
                    {doctor.name.charAt(0)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-[#0078a3]">
                    {doctor.name}
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <Badge variant="secondary" className="text-xs">
                      <StethoscopeIcon className="mr-1 size-3" />
                      {doctor.specialty}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <ClockIcon className="size-3.5 shrink-0" />
                  <span className="truncate">{doctor.experience}</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <BanknoteIcon className="size-3.5 shrink-0" />
                  <span className="truncate">₹{doctor.fee.toLocaleString("en-IN")}</span>
                </div>
                <div className="col-span-2 flex items-center gap-1.5 text-muted-foreground">
                  <Building2Icon className="size-3.5 shrink-0" />
                  <span className="truncate">{doctor.hospital}</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
                {doctor.description}
              </p>

              <div className="mt-auto flex items-center gap-2 pt-2 border-t">
                <EditDoctorDialog doctor={doctor} />
                <DeleteDoctorButton id={doctor.id} name={doctor.name} />
              </div>
            </div>
          )
        })}
      </div>

      {doctors.length === 0 ? (
        <div className="rounded-2xl border bg-white p-12 text-center text-muted-foreground">
          No doctors yet. Add the first one to publish it.
        </div>
      ) : null}
    </div>
  )
}
