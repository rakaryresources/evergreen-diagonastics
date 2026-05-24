"use client"

import { Column } from "@tanstack/react-table"
import { ArrowUpDown, ArrowUp, ArrowDown } from "@/components/ui/icons"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>
  title: string
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>
  }

  const sort = column.getIsSorted()

  return (
    <div className={cn("flex items-center", className)}>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 -ml-2 px-2 text-left font-medium"
        onClick={() => column.toggleSorting(sort === "asc")}
      >
        <span>{title}</span>
        {sort === "desc" ? (
          <ArrowDown className="ml-2 h-3.5 w-3.5" />
        ) : sort === "asc" ? (
          <ArrowUp className="ml-2 h-3.5 w-3.5" />
        ) : (
          <ArrowUpDown className="ml-2 h-3.5 w-3.5 opacity-50" />
        )}
      </Button>
    </div>
  )
}
