"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { Check } from "@/components/ui/icons"
import { cn } from "@/lib/utils"

type DropdownContextValue = {
  open: boolean
  setOpen: (open: boolean) => void
  triggerRef: React.RefObject<HTMLDivElement | null>
  contentId: string
}

const DropdownContext = React.createContext<DropdownContextValue | null>(null)

function useDropdown() {
  const ctx = React.useContext(DropdownContext)
  if (!ctx) throw new Error("DropdownMenu components must be used within <DropdownMenu>")
  return ctx
}

function DropdownMenu({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : uncontrolledOpen
  const triggerRef = React.useRef<HTMLDivElement>(null)
  const contentId = React.useId()

  const setOpen = React.useCallback(
    (value: boolean) => {
      if (!isControlled) setUncontrolledOpen(value)
      onOpenChange?.(value)
    },
    [isControlled, onOpenChange]
  )

  React.useEffect(() => {
    if (!open) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, setOpen])

  const ctxValue = React.useMemo(
    () => ({ open, setOpen, triggerRef, contentId }),
    [open, setOpen, contentId]
  )

  return (
    <DropdownContext.Provider value={ctxValue}>
      {children}
    </DropdownContext.Provider>
  )
}

function DropdownMenuTrigger({
  children,
  className,
  onClick,
  ...props
}: React.ComponentProps<"div">) {
  const { open, setOpen, triggerRef, contentId } = useDropdown()

  return (
    <div
      ref={triggerRef}
      data-slot="dropdown-menu-trigger"
      role="button"
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={contentId}
      className={cn("cursor-pointer", className)}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) {
          setOpen(!open)
        }
      }}
      {...props}
    >
      {children}
    </div>
  )
}

function DropdownMenuContent({
  className,
  align = "center",
  sideOffset = 4,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  align?: "start" | "center" | "end"
  sideOffset?: number
}) {
  const { open, setOpen, triggerRef, contentId } = useDropdown()
  const contentRef = React.useRef<HTMLDivElement>(null)
  const [position, setPosition] = React.useState<{ top: number; left: number } | null>(null)

  const computePosition = React.useCallback(() => {
    const trigger = triggerRef.current
    if (!trigger) return

    const triggerRect = trigger.getBoundingClientRect()
    const contentEl = contentRef.current
    const contentWidth = contentEl?.offsetWidth ?? 200

    let left: number
    switch (align) {
      case "start":
        left = triggerRect.left
        break
      case "end":
        left = triggerRect.right - contentWidth
        break
      default:
        left = triggerRect.left + triggerRect.width / 2 - contentWidth / 2
    }

    setPosition({
      top: triggerRect.bottom + sideOffset,
      left: Math.max(8, Math.min(left, window.innerWidth - contentWidth - 8)),
    })
  }, [triggerRef, align, sideOffset])

  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(computePosition)
      window.addEventListener("scroll", computePosition, true)
      window.addEventListener("resize", computePosition)

      function handleClickOutside(e: MouseEvent) {
        if (
          contentRef.current &&
          !contentRef.current.contains(e.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(e.target as Node)
        ) {
          setOpen(false)
        }
      }
      // Delay to avoid firing on the same click that opened
      const timer = setTimeout(() => {
        document.addEventListener("mousedown", handleClickOutside)
      }, 0)

      return () => {
        clearTimeout(timer)
        document.removeEventListener("mousedown", handleClickOutside)
        window.removeEventListener("scroll", computePosition, true)
        window.removeEventListener("resize", computePosition)
      }
    }
  }, [open, setOpen, computePosition, triggerRef])

  if (!open || !position) return null

  return createPortal(
    <div
      ref={contentRef}
      id={contentId}
      data-slot="dropdown-menu-content"
      role="menu"
      className={cn(
        "fixed z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95",
        className
      )}
      style={{
        top: position.top,
        left: position.left,
      }}
      {...props}
    >
      {children}
    </div>,
    document.body
  )
}

function DropdownMenuItem({
  className,
  onSelect,
  disabled = false,
  ...props
}: React.ComponentProps<"div"> & {
  onSelect?: () => void
  disabled?: boolean
}) {
  const { setOpen } = useDropdown()

  return (
    <div
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      data-slot="dropdown-menu-item"
      data-disabled={disabled ? "" : undefined}
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      onClick={() => {
        if (disabled) return
        onSelect?.()
        setOpen(false)
      }}
      onKeyDown={(e) => {
        if (disabled) return
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onSelect?.()
          setOpen(false)
        }
      }}
      {...props}
    />
  )
}

function DropdownMenuLabel({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dropdown-menu-label"
      className={cn(
        "px-2 py-1.5 text-sm font-medium text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function DropdownMenuCheckboxItem({
  className,
  checked,
  onCheckedChange,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  checked?: boolean
  onCheckedChange?: (checked: boolean) => void
}) {
  const { setOpen } = useDropdown()

  return (
    <div
      role="menuitemcheckbox"
      aria-checked={checked}
      data-slot="dropdown-menu-checkbox-item"
      className={cn(
        "relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground",
        className
      )}
      onClick={(e) => {
        e.stopPropagation()
        onCheckedChange?.(!checked)
      }}
      {...props}
    >
      <span className="flex size-4 items-center justify-center rounded-sm border border-primary">
        {checked && <Check className="size-3.5" />}
      </span>
      {children}
    </div>
  )
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuCheckboxItem,
}
