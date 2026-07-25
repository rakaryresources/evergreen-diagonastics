"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PencilIcon, PlusIcon, Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import {
  CldUploadWidget,
  type CloudinaryUploadWidgetResults,
} from "next-cloudinary"
import { CloudinaryImage } from "@/components/ui/cloudinary-image"

import { updateDoctor, type UpdateDoctorState } from "@/app/admin/actions"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const initialState: UpdateDoctorState = {
  success: false,
  message: "",
}

const DOCTOR_PHOTO_FOLDER = "evergreen/doctors"

function makePhotoPublicId() {
  return `doctor-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

type Doctor = {
  id: string
  name: string
  specialty: string
  experience: string
  description: string
  hospital: string
  fee: number
  image: string | null
  sortOrder: number
}

export function EditDoctorDialog({ doctor }: { doctor: Doctor }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(updateDoctor, initialState)

  const [photoPublicId, setPhotoPublicId] = useState<string | null>(null)
  const [uploadedImage, setUploadedImage] = useState<string | null>(doctor.image)

  useEffect(() => {
    if (!open) return
    setPhotoPublicId(makePhotoPublicId())
    setUploadedImage(doctor.image)
  }, [open, doctor.image])

  useEffect(() => {
    if (!state.success) return

    formRef.current?.reset()
    setOpen(false)
    setUploadedImage(null)
    setPhotoPublicId(null)
    toast.success(state.message)
  }, [state])

  function handleUploadSuccess(results: CloudinaryUploadWidgetResults) {
    if (results?.event !== "success") return
    const info = results.info
    if (info && typeof info === "object" && typeof info.public_id === "string") {
      setUploadedImage(info.public_id)
      toast.success("Photo uploaded. Save the doctor to apply it.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="ghost" size="sm">
            <PencilIcon className="size-4 mr-1" />
            Edit
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit doctor</DialogTitle>
          <DialogDescription>
            Update the details for {doctor.name}.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents" key={open ? `open-${doctor.id}` : `closed-${doctor.id}`}>
          <input type="hidden" name="id" value={doctor.id} />
          <input type="hidden" name="isActive" value="true" />
          <input type="hidden" name="image" value={uploadedImage ?? ""} />

          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-doctor-name">Doctor name</FieldLabel>
              <Input
                id="edit-doctor-name"
                name="name"
                defaultValue={doctor.name}
                required
                maxLength={120}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-doctor-specialty">Specialty</FieldLabel>
              <Input
                id="edit-doctor-specialty"
                name="specialty"
                defaultValue={doctor.specialty}
                required
                maxLength={80}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-doctor-experience">Experience</FieldLabel>
              <Input
                id="edit-doctor-experience"
                name="experience"
                defaultValue={doctor.experience}
                required
                maxLength={80}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-doctor-hospital">Hospital</FieldLabel>
              <Input
                id="edit-doctor-hospital"
                name="hospital"
                defaultValue={doctor.hospital}
                required
                maxLength={120}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-doctor-fee">Consultation fee (₹)</FieldLabel>
              <Input
                id="edit-doctor-fee"
                name="fee"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={doctor.fee}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-doctor-sort-order">Sort order</FieldLabel>
              <Input
                id="edit-doctor-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue={doctor.sortOrder}
              />
              <FieldDescription>Lower numbers appear first.</FieldDescription>
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="edit-doctor-description">Description</FieldLabel>
              <Input
                id="edit-doctor-description"
                name="description"
                defaultValue={doctor.description}
                required
                maxLength={500}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel>Doctor photo</FieldLabel>
              <FieldDescription>
                Upload a portrait. It is stored on Cloudinary under
                <span className="font-medium text-foreground"> {DOCTOR_PHOTO_FOLDER}/</span>.
              </FieldDescription>

              <div className="mt-2 flex items-center gap-4">
                <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e2ecf0] bg-[#f4f8fa]">
                  {uploadedImage ? (
                    <CloudinaryImage
                      src={uploadedImage}
                      fill
                      alt="Doctor photo preview"
                      sizes="80px"
                      crop={{ type: "fill", source: true, gravity: "face" }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-medium text-muted-foreground">
                      No photo
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  {open && photoPublicId ? (
                    <CldUploadWidget
                      key={photoPublicId}
                      signatureEndpoint="/api/cloudinary-signature"
                      options={{
                        folder: DOCTOR_PHOTO_FOLDER,
                        publicId: photoPublicId,
                        resourceType: "image",
                        multiple: false,
                        sources: ["local", "url", "camera", "google_drive", "dropbox"],
                        clientAllowedFormats: ["jpg", "jpeg", "png", "webp", "heic", "avif"],
                        maxImageFileSize: 8_000_000,
                        cropping: true,
                        croppingAspectRatio: 0.75,
                        showSkipCropButton: false,
                      }}
                      onSuccess={handleUploadSuccess}
                    >
                      {({ open: openWidget, results, error }) => {
                        const isUploading =
                          !!results &&
                          (results.event === "start" || results.event === "upload-added")
                        return (
                          <div className="flex flex-wrap items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => openWidget()}
                            >
                              <PlusIcon data-icon="inline-start" />
                              {uploadedImage ? "Replace photo" : "Upload photo"}
                            </Button>
                            {uploadedImage ? (
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => setUploadedImage(null)}
                              >
                                <Trash2Icon data-icon="inline-start" />
                                Remove
                              </Button>
                            ) : null}
                            {isUploading ? (
                              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Loader2Icon className="size-3 animate-spin" />
                                Uploading…
                              </span>
                            ) : null}
                            {error ? (
                              <span className="text-xs text-destructive">
                                Upload failed. Please try again.
                              </span>
                            ) : null}
                          </div>
                        )
                      }}
                    </CldUploadWidget>
                  ) : (
                    <Button type="button" variant="outline" disabled>
                      <PlusIcon data-icon="inline-start" />
                      Upload photo
                    </Button>
                  )}
                </div>
              </div>
            </Field>
          </FieldGroup>

          {!state.success && state.message ? (
            <FieldError>{state.message}</FieldError>
          ) : null}

          <DialogFooter>
            <DialogClose render={<Button type="button" variant="outline" />}>
              Cancel
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending ? <Loader2Icon data-icon="inline-start" className="animate-spin" /> : null}
              {pending ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
