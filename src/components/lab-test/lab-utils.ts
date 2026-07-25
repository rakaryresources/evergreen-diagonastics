// Derived lab names for visual variety — replace with real lab data when available
const LAB_NAMES = [
  "Apollo Diagnostics",
  "Unipath Specialty Laboratory",
  "Organ Diagnostic",
  "Dr Lal Path Labs",
  "Suraksha Diagnostic",
]

export function getLabName(testName: string): string {
  let hash = 0
  for (let i = 0; i < testName.length; i++) {
    hash = (hash << 5) - hash + testName.charCodeAt(i)
    hash |= 0
  }
  const index = Math.abs(hash) % LAB_NAMES.length
  return LAB_NAMES[index]
}

type LabStyle = {
  bg: string
  text: string
  border: string
  accent: string
}

const LAB_STYLES: Record<string, LabStyle> = {
  "Apollo Diagnostics": {
    bg: "bg-[#faf4e8]",
    text: "text-[#5e4b1e]",
    border: "border-[#e5d9b8]",
    accent: "#c49a3c",
  },
  "Unipath Specialty Laboratory": {
    bg: "bg-[#e8f5e9]",
    text: "text-[#1b5e20]",
    border: "border-[#c8e6c9]",
    accent: "#4caf50",
  },
  "Organ Diagnostic": {
    bg: "bg-[#ffebee]",
    text: "text-[#b71c1c]",
    border: "border-[#ffcdd2]",
    accent: "#e53935",
  },
  "Dr Lal Path Labs": {
    bg: "bg-[#f3e5f5]",
    text: "text-[#4a148c]",
    border: "border-[#e1bee7]",
    accent: "#8e24aa",
  },
  "Suraksha Diagnostic": {
    bg: "bg-[#e3f2fd]",
    text: "text-[#0d47a1]",
    border: "border-[#bbdefb]",
    accent: "#1e88e5",
  },
}

export function getLabStyle(labName: string): LabStyle {
  return (
    LAB_STYLES[labName] ?? {
      bg: "bg-[#eef5f8]",
      text: "text-[#2d4654]",
      border: "border-[#e2e8f0]",
      accent: "#6b8fa3",
    }
  )
}
