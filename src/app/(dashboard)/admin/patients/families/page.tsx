"use client"

import { useState } from "react"
import { Users, Link2 } from "@/components/ui/icons"

import { FamilyList } from "@/components/families/family-list"
import { DuplicatePhonesList } from "@/components/families/duplicate-phones-list"

const TABS = [
  { key: "duplicates", label: "Potential Families", icon: Link2 },
  { key: "families", label: "All Families", icon: Users },
] as const

type TabKey = (typeof TABS)[number]["key"]

export default function FamiliesPage() {
  const [tab, setTab] = useState<TabKey>("duplicates")

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Family Management</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Detect and manage families. Patients who share the same phone number are grouped as potential families.
        </p>
      </div>

      <div className="flex gap-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
            }`}
          >
            <t.icon className="size-4" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "duplicates" ? <DuplicatePhonesList /> : <FamilyList />}
    </div>
  )
}