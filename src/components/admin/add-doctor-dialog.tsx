"use client"

import { useActionState, useEffect, useRef, useState } from "react"
import { Loader2Icon, PlusIcon, Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import {
  CldUploadWidget,
  type CloudinaryUploadWidgetResults,
} from "next-cloudinary"
import { CloudinaryImage } from "@/components/ui/cloudinary-image"

import { createDoctor, type CreateDoctorState } from "@/app/admin/actions"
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

const initialState: CreateDoctorState = {
  success: false,
  message: "",
}

// Cloudinary folder used for every doctor photo, and the name under which each
// upload is stored. Real doctor names live in the database; the stored
// `image` value is this Cloudinary public_id (e.g.
// "evergreen/doctors/doctor-1719..."). Admins can swap the photo later.
const DOCTOR_PHOTO_FOLDER = "evergreen/doctors"

function makePhotoPublicId() {
  return `doctor-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

export function AddDoctorDialog() {
  const formRef = useRef<HTMLFormElement>(null)
  const [open, setOpen] = useState(false)
  const [state, formAction, pending] = useActionState(createDoctor, initialState)

  // The Cloudinary public_id chosen for the photo at the moment the dialog is
  // opened. Regenerated on every open so each upload lands on a unique asset.
  const [photoPublicId, setPhotoPublicId] = useState<string | null>(null)
  // The public_id returned by Cloudinary once an upload succeeds — this is
  // what gets stored in the `image` column.
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  useEffect(() => {
    if (!open) return

    // Fresh upload slot each time the dialog opens.
    setPhotoPublicId(makePhotoPublicId())
    setUploadedImage(null)
  }, [open])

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
      toast.success("Photo uploaded. Save the doctor to publish it.")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <PlusIcon data-icon="inline-start" />
            Add doctor
          </Button>
        }
      />
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a doctor</DialogTitle>
          <DialogDescription>
            The doctor will be published immediately in the public doctors directory.
          </DialogDescription>
        </DialogHeader>

        <form ref={formRef} action={formAction} className="contents">
          {/* Stored Cloudinary public_id (e.g. "evergreen/doctors/doctor-..."),
              or empty to use a generated portrait fallback. */}
          <input type="hidden" name="image" value={uploadedImage ?? ""} />

          <FieldGroup className="sm:grid sm:grid-cols-2">
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="doctor-name">Doctor name</FieldLabel>
              <Input
                id="doctor-name"
                name="name"
                placeholder="Dr. Jane Doe"
                required
                maxLength={120}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="doctor-specialty">Specialty</FieldLabel>
              <Input
                id="doctor-specialty"
                name="specialty"
                placeholder="Cardiology"
                required
                maxLength={80}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="doctor-experience">Experience</FieldLabel>
              <Input
                id="doctor-experience"
                name="experience"
                placeholder="12 years"
                required
                maxLength={80}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="doctor-hospital">Hospital</FieldLabel>
              <Input
                id="doctor-hospital"
                name="hospital"
                placeholder="Apollo Hospital Chennai"
                required
                maxLength={120}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="doctor-fee">Consultation fee (₹)</FieldLabel>
              <Input
                id="doctor-fee"
                name="fee"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                placeholder="500"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="doctor-sort-order">Sort order</FieldLabel>
              <Input
                id="doctor-sort-order"
                name="sortOrder"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                defaultValue="0"
              />
              <FieldDescription>Lower numbers appear first.</FieldDescription>
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="doctor-description">Description</FieldLabel>
              <Input
                id="doctor-description"
                name="description"
                placeholder="Senior consultant specialising in interventional cardiology"
                required
                maxLength={500}
              />
            </Field>

            <Field className="sm:col-span-2">
              <FieldLabel>Doctor photo</FieldLabel>
              <FieldDescription>
                Upload a portrait. It is stored on Cloudinary under
                <span className="font-medium text-foreground"> {DOCTOR_PHOTO_FOLDER}/</span>.
                Leave empty to use a generated portrait fallback.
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
                  {/* The signed upload widget is only mounted once the dialog is
                      open and a fresh public_id has been minted. Keying it by
                      that public_id guarantees a brand-new widget (and upload
                      slot) for every dialog open. */}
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
                          (results.event === "start" ||
                            results.event === "upload-added")
                        return (
                          <div className="flex flex-wrap items-center gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => openWidget()}
                              disabled={!!uploadedImage}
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
              {pending ? "Adding..." : "Add doctor"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}