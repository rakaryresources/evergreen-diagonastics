import { prisma } from "./db"

// Clinic-based tests: require physical visit to the medical center
export const CLINIC_CATEGORIES = new Set([
  "CT Scan",
  "X-Ray",
  "Ultrasound (USG)",
  "Endoscopy",
  "Dental",
  "Cardiac Diagnostics",
  "Neuro-Diagnostics",
  "Pulmonary",
  "Gastrointestinal",
  "Urology",
  "Skin Treatment",
  "Footcare",
  "Hearing Tests",
])

// Diagnostics: lab-based tests, often with home sample collection
export const DIAGNOSTICS_CATEGORIES = new Set([
  "Blood Tests",
  "Diabetes",
  "Kidney Function",
  "Lipid Profile",
  "Liver Function",
  "Thyroid",
  "Hormones",
  "Infection Tests",
  "Vitamins",
  "Breath Tests",
  "Health Packages",
])

export function getCategoryType(categoryName: string): "CLINIC" | "DIAGNOSTICS" | null {
  if (CLINIC_CATEGORIES.has(categoryName)) return "CLINIC"
  if (DIAGNOSTICS_CATEGORIES.has(categoryName)) return "DIAGNOSTICS"
  return null
}

export function getCategoryTypeLabel(type: "CLINIC" | "DIAGNOSTICS" | null): string {
  if (type === "CLINIC") return "Clinic-based"
  if (type === "DIAGNOSTICS") return "Diagnostics"
  return "Unknown"
}

export async function getActiveCategories() {
  return prisma.testCategory.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  })
}

export async function getCategoriesByType(type: "CLINIC" | "DIAGNOSTICS") {
  return prisma.testCategory.findMany({
    where: { isActive: true, type },
    orderBy: { sortOrder: "asc" },
  })
}
