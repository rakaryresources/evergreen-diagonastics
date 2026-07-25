"use client"

import { type ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, MoreHorizontal } from "lucide-react"
import { getCldImageUrl } from "next-cloudinary"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export type Doctor = {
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

function truncateWords(value: string, limit = 10) {
  const words = value.trim().split(/\s+/)

  if (words.length <= limit) return value

  return `${words.slice(0, limit).join(" ")}...`
}

export const columns: ColumnDef<Doctor>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          <ArrowUpDown data-icon="inline-end" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const doctor = row.original
      const avatarUrl = doctor.image
        ? getCldImageUrl({
            src: doctor.image,
            width: 64,
            height: 64,
            crop: { type: "fill", source: true, gravity: "face" },
          })
        : null
      return (
        <div className="flex items-center gap-3">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={doctor.name}
              className="size-9 rounded-full object-cover"
            />
          ) : (
            <div className="flex size-9 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
              {doctor.name.charAt(0)}
            </div>
          )}
          <span className="font-medium">{doctor.name}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "specialty",
    header: "Specialty",
    cell: ({ row }) => (
      <Badge variant="secondary">{row.original.specialty}</Badge>
    ),
  },
  {
    accessorKey: "experience",
    header: "Experience",
  },
  {
    accessorKey: "hospital",
    header: "Hospital",
    cell: ({ row }) => (
      <span className="whitespace-normal text-muted-foreground">
        {row.original.hospital}
      </span>
    ),
  },
  {
    accessorKey: "fee",
    header: "Fee",
    cell: ({ row }) => (
      <span className="font-medium">
        ₹{row.original.fee.toLocaleString("en-IN")}
      </span>
    ),
  },
  {
    accessorKey: "sortOrder",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Order
          <ArrowUpDown data-icon="inline-end" />
        </Button>
      )
    },
    cell: ({ row }) => (
      <span className="text-muted-foreground">{row.original.sortOrder}</span>
    ),
  },
  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => (
      <span
        className="block max-w-64 whitespace-normal text-muted-foreground"
        title={row.original.description}
      >
        {truncateWords(row.original.description)}
      </span>
    ),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const doctor = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="icon">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(doctor.id)}
            >
              Copy doctor ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Edit details</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Deactivate
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
