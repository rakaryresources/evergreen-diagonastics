"use client"

import { getCldImageUrl } from "next-cloudinary"

type CropType = "fill" | "crop" | "thumb" | "scale" | "fit" | "limit" | "pad" | "lpad" | "mpad" | "fill_pad" | "lfill" | "mfit" | "imagga_crop" | "imagga_scale" | "auto"

type CloudinaryImageProps = {
  src: string
  alt: string
  width?: number
  height?: number
  fill?: boolean
  crop?: { type: CropType; source?: boolean; gravity?: string }
  className?: string
  loading?: "lazy" | "eager"
  sizes?: string
}

export function CloudinaryImage({
  src,
  alt,
  width,
  height,
  fill,
  crop,
  className,
  loading,
  sizes,
}: CloudinaryImageProps) {
  const url = getCldImageUrl({
    src,
    width,
    height,
    crop: crop as any,
  })

  return (
    <img
      src={url}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={loading}
      sizes={sizes}
      className={className}
    />
  )
}
