"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Package, Check } from "@/components/ui/icons"
import { useCart } from "@/hooks/use-cart"

type MedicineCardProps = {
  id: string
  name: string
  description: string
  price: number
  stock: number
  index?: number
  accentColor?: string
}

export function MedicineCard({
  id,
  name,
  description,
  price,
  stock,
  index = 0,
  accentColor = "#22c55e",
}: MedicineCardProps) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)

  const inCart = items.some((item) => item.id === id)

  const handleAdd = () => {
    if (inCart || added) return
    addItem({ id, name, category: "Medicine", price })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const isOutOfStock = stock <= 0

  return (
    <div
      className="group relative flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-slate-300/60 active:scale-[0.98]"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Top accent bar */}
      <div className="absolute top-0 left-5 right-5 h-[3px] rounded-b-full opacity-60" style={{ backgroundColor: accentColor }} />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200"
            style={{ backgroundColor: `${accentColor}12`, color: accentColor }}
          >
            <Package size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-slate-900 leading-tight truncate">{name}</h3>
            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-2">
              {description || "No description available"}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
        <div className="flex flex-col">
          <span className="text-xs text-slate-400 font-medium">Price</span>
          <span className="text-base font-bold text-slate-900">Rs. {price.toLocaleString("en-IN")}</span>
        </div>

        <div className="flex items-center gap-3">
          {stock > 0 ? (
            <span className="text-[11px] font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              In Stock
            </span>
          ) : (
            <span className="text-[11px] font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
              Out of Stock
            </span>
          )}

          <Button
            size="sm"
            onClick={handleAdd}
            disabled={isOutOfStock || inCart || added}
            className="h-8 gap-1.5 rounded-lg text-xs font-semibold transition-all duration-200 active:scale-95"
            style={
              added || inCart
                ? { backgroundColor: "#16a34a", color: "white" }
                : { backgroundColor: accentColor, color: "white" }
            }
          >
            {added || inCart ? (
              <>
                <Check size={14} aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={14} aria-hidden="true" />
                Add
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
