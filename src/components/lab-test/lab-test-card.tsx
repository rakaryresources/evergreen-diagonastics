"use client"

import { Check, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { getLabName, getLabStyle } from "./lab-utils"

type LabTestCardProps = {
  id: string
  name: string
  category: string
  price: number
  index: number
  accentColor?: string
}

export function LabTestCard({ id, name, category, price, index, accentColor = "#0078a3" }: LabTestCardProps) {
  const lab = getLabName(name)
  const style = getLabStyle(lab)
  const displayId = id.slice(-3).toUpperCase()
  const staggerDelay = Math.min(index * 25, 250)

  const { hasItem, toggleItem, hydrated } = useCart()
  const inCart = hydrated && hasItem(id)

  return (
    <article
      className="lab-test-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 soft-card active:soft-inset"
      style={{
        "--stagger-delay": `${staggerDelay}ms`,
        contentVisibility: "auto",
        containIntrinsicSize: "0 260px",
        "--accent": accentColor,
      } as React.CSSProperties}
    >


      {/* Top row: Lab badge + ID */}
      <div className="flex items-center justify-between gap-3">
        <span
          className={`inline-flex items-center rounded-2xl border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider truncate max-w-[150px] ${style.bg} ${style.text} ${style.border}`}
          title={lab}
        >
          {lab}
        </span>
        {inCart ? (
          <div className="pointer-events-none inline-flex shrink-0 items-center gap-1 rounded-2xl bg-[#0ea271] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white shadow-sm animate-in fade-in zoom-in-95 duration-200 ease-out">
            <Check size={10} aria-hidden="true" />
            In cart
          </div>
        ) : (
          <span className="text-[11px] font-normal text-slate-400 shrink-0">
            #{displayId}
          </span>
        )}
      </div>

      {/* Category */}
      <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">
        {category}
      </p>

      {/* Test Name */}
      <h3
        className="mt-1 text-[15px] font-medium leading-snug tracking-tight text-slate-900 line-clamp-2"
        title={name}
      >
        {name}
      </h3>

      {/* Spacer */}
      <div className="mt-auto" />

      {/* Bottom row: Price + ADD */}
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span 
          className="text-lg font-semibold tracking-tight"
          style={{ color: accentColor }}
        >
          ₹{price.toLocaleString("en-IN")}
        </span>
        <button
          type="button"
          aria-pressed={inCart}
          onClick={() => toggleItem({ id, name, category, price })}
          className={`inline-flex h-9 items-center gap-1 rounded-2xl border px-3.5 text-xs font-medium transition-[transform,colors,opacity] duration-150 ease-out cursor-pointer active:scale-[0.97] ${
            inCart
              ? "border-[#0ea271] bg-[#0ea271] text-white hover:bg-[#0c8f63] hover:border-[#0c8f63]"
              : "border-[var(--accent)] bg-white text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white hover:shadow-sm"
          }`}
        >
          {inCart ? (
            <>
              <Trash2 size={14} aria-hidden="true" />
              ADDED
            </>
          ) : (
            <>
              <Plus size={14} aria-hidden="true" />
              ADD
            </>
          )}
        </button>
      </div>


    </article>
  )
}
