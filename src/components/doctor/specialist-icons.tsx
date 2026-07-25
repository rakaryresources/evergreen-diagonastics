import * as React from "react"

export interface SpecialistIconProps extends React.ComponentProps<"svg"> {
  department: string
  size?: number | string
}

export function SpecialistIcon({ department, size = 20, ...props }: SpecialistIconProps) {
  const normDept = department.trim().toLowerCase()

  // Define clean, custom SVG paths for all 26 specialties
  if (normDept.includes("cardiology")) {
    // Cardiology: Heart with heartbeat line
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        <path d="M3.22 12h3.28l1.5-3 2.5 6 1.5-4h3.28" strokeWidth="1.8" />
      </svg>
    )
  }

  if (normDept.includes("dental") || normDept.includes("maxillofacial")) {
    // Dental/Maxillofacial: Detailed Tooth icon
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2C9.5 2 7 3.5 7 6.5c0 2 1 3.5 1 5.5-.3 2.5-2.5 3-2.5 5.5C5.5 20 7.5 22 10 22c1.5 0 2-1 2-2.5 0 1.5.5 2.5 2 2.5 2.5 0 4.5-2 4.5-4.5 0-2.5-2.2-3-2.5-5.5 0-2 1-3.5 1-5.5C17 3.5 14.5 2 12 2Z" />
        <path d="M12 2v6" strokeWidth="1.5" strokeDasharray="2 2" />
        <path d="M9 6c0 1.5.5 2 1.5 2M15 6c0 1.5-.5 2-1.5 2" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("neuro") || normDept.includes("nurology")) {
    // Neurology/Neuro Surgeon: Detailed Brain outline
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9.5 2A4.5 4.5 0 0 0 5 6.5c0 .65.14 1.25.38 1.8A4.5 4.5 0 0 0 4 12.5c0 1.45.68 2.74 1.74 3.58A4.5 4.5 0 0 0 10.5 20h1" />
        <path d="M14.5 2A4.5 4.5 0 0 1 19 6.5c0 .65-.14 1.25-.38 1.8A4.5 4.5 0 0 1 20 12.5c0 1.45-.68 2.74-1.74 3.58A4.5 4.5 0 0 1 13.5 20h-1" />
        <path d="M12 2v18" strokeWidth="1.5" />
        <path d="M12 8c-2 0-3-1-3-2.5M12 12c-2.5 0-3.5 1-3.5 2.5M12 16c-1.5 0-2.5 1-2.5 2" />
        <path d="M12 8c2 0 3-1 3-2.5M12 12c2.5 0 3.5 1 3.5 2.5M12 16c1.5 0 2.5 1 2.5 2" />
      </svg>
    )
  }

  if (normDept.includes("orthopeadic") || normDept.includes("orthopaedic") || normDept.includes("spine")) {
    // Orthopedic/Spine: Bone shape
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6.5 10c1-1.5 0-4-1.5-4.5S2 7 2 8.5s2.5 2 4.5 1.5ZM17.5 14c-1 1.5 0 4 1.5 4.5s3-1.5 3-3-2.5-2-4.5-1.5ZM6.5 10l11 4M5 7c-1 1.5 1 3.5 1.5 3M19 17.5c1-1.5-1-3.5-1.5-3" />
        <path d="M10 6.5A4.5 4.5 0 0 0 6.5 10c2-.5 3.5-2.5 3.5-3.5ZM14 17.5a4.5 4.5 0 0 0 3.5-3.5c-2 .5-3.5 2.5-3.5 3.5Z" fill="currentColor" fillOpacity="0.2" />
      </svg>
    )
  }

  if (normDept.includes("dermatologist") || normDept.includes("skin")) {
    // Dermatologist: Sparkle & Skin pores representation
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" strokeWidth="1.5" />
        <path d="M5.22 5.22l2.12 2.12M16.66 16.66l2.12 2.12M3 21c4-2 7-2 11 0s6-1 7-3" />
        <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" fill="currentColor" fillOpacity="0.1" />
        <path d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
      </svg>
    )
  }

  if (normDept.includes("pulmonology") || normDept.includes("lung")) {
    // Pulmonology: Lungs
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3v6M12 9c-1.5-1.5-4-2-6.5-1A5 5 0 0 0 2 13c0 4 2.5 7.5 7 8a3 3 0 0 0 3-2.5" />
        <path d="M12 9c1.5-1.5 4-2 6.5-1A5 5 0 0 1 22 13c0 4-2.5 7.5-7 8a3 3 0 0 1-3-2.5" />
        <path d="M8.5 13.5c-1 0-2 1-2 2M15.5 13.5c1 0 2 1 2 2" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("ent")) {
    // ENT (Ear, Nose, Throat): Ear profile + Soundwave
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 3a4 4 0 0 0-4 4c0 3 2 4.5 2 6.5a2.5 2.5 0 0 1-5 0" />
        <path d="M12 10.5a4.5 4.5 0 0 1 7.5-3.5M10 13.5H4M8 10.5H4M6 16.5H4" strokeWidth="1.5" />
        <circle cx="14" cy="17.5" r="1.5" />
      </svg>
    )
  }

  if (normDept.includes("gynaecologist") || normDept.includes("breast")) {
    // Gynaecologist/Breast Surgeon: Female ribbon/shield representation
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="9" r="5" />
        <path d="M12 14v8M9 18h6" />
        <path d="M12 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="currentColor" fillOpacity="0.1" />
      </svg>
    )
  }

  if (normDept.includes("diabetologist")) {
    // Diabetologist: Glucose ring / Insulin drop
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 22a7 7 0 0 0 7-7c0-4.3-7-13-7-13S5 10.7 5 15a7 7 0 0 0 7 7Z" />
        <circle cx="12" cy="15" r="2.5" fill="currentColor" fillOpacity="0.2" />
        <path d="M12 11.5v1" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("ophthalmologist") || normDept.includes("vision") || normDept.includes("eye")) {
    // Ophthalmologist: Detailed Eye icon
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    )
  }

  if (normDept.includes("pediatrician") || normDept.includes("child")) {
    // Pediatrician: Happy child/baby icon
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="10" r="6" />
        <path d="M8 9.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM16 9.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" fill="currentColor" />
        <path d="M9.5 14c.5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5" />
        <path d="M12 4c.8-1.5 2.5-2 2.5-2" strokeWidth="1.5" />
        <path d="M5.5 15c-1 0-2 1.5-1.5 2.5s2 .5 2-1" />
        <path d="M18.5 15c1 0 2 1.5 1.5 2.5s-2 .5-2-1" />
      </svg>
    )
  }

  if (normDept.includes("hematology") || normDept.includes("blood")) {
    // Hematology: Blood drop
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2L4.5 12a8 8 0 1 0 15 0L12 2Z" />
        <path d="M12 18.5a4.5 4.5 0 0 0 4.5-4.5c0-2-4.5-5.5-4.5-5.5S7.5 12 7.5 14a4.5 4.5 0 0 0 4.5 4.5Z" fill="currentColor" fillOpacity="0.2" />
      </svg>
    )
  }

  if (normDept.includes("gastroenterologist") || normDept.includes("stomach")) {
    // Gastroenterologist: Stomach/stomach-like shape representation
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3v3M10 20c-3 0-6-1.5-6-4.5 0-4 4.5-6.5 8-6.5s8 2.5 8 6.5c0 3-3 4.5-6 4.5h-4Z" />
        <path d="M8 9.5c0-1.5 1.5-2.5 4-2.5s4 1 4 2.5M12 11v6" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("nephrologist") || normDept.includes("kidney")) {
    // Nephrologist: Kidney pair outline
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9.5 4.5C8 5.5 7 7.5 7 10c0 4.5 3 6.5 3.5 9.5.5-3 3.5-5 3.5-9.5 0-2.5-1-4.5-2.5-5.5Z" />
        <path d="M14.5 4.5c1.5 1 2.5 3 2.5 5.5 0 4.5-3 6.5-3.5 9.5-.5-3-3.5-5-3.5-9.5 0-2.5 1-4.5 2.5-5.5Z" />
        <path d="M12 3v1.5M12 19.5V21" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("surgeon")) {
    // Surgeon: Crossed scalpels / Surgical cross
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14.5 2.5L21.5 9.5M16 4l-4 4M20 8l-4 4M10.5 9.5L3.5 16.5a2 2 0 1 0 2.8 2.8l7-7" />
        <path d="M6 14l-4 4a1.5 1.5 0 0 0 2 2l4-4" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("urologist")) {
    // Urologist: Bladder icon
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3v3M9.5 20c-3.5 0-5.5-2.5-5.5-6.5s3.5-5.5 8-5.5 8 1.5 8 5.5-2 6.5-5.5 6.5h-5Z" />
        <path d="M12 9v6M10.5 12h3" strokeWidth="1.5" />
      </svg>
    )
  }

  if (normDept.includes("geriatrician") || normDept.includes("elder")) {
    // Geriatrician: Elder walking cane / supportive hands representation
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16.5 4.5A2.5 2.5 0 0 0 14 2h-3a1 1 0 0 0 0 2h3v16a1 1 0 0 0 2 0V4.5ZM7.5 8.5L9 11M6 22h8" />
        <path d="M8 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" fill="currentColor" fillOpacity="0.2" />
      </svg>
    )
  }

  if (normDept.includes("rheumatologist")) {
    // Rheumatologist: Joints/immune
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 2v6M12 16v6M2 12h6M16 12h6" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M9.5 9.5l-2.12-2.12M16.62 16.62l-2.12-2.12" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    )
  }

  // Default: Stethoscope / General Physician icon
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4.5 16.5A2.5 2.5 0 0 1 2 14v-3c0-3.5 2.5-6 6-6s6 2.5 6 6v3a2.5 2.5 0 0 1-2.5 2.5h-7ZM14 11h4.5a2.5 2.5 0 0 1 2.5 2.5V17a3 3 0 0 1-6 0v-3.5" />
      <circle cx="17" cy="19.5" r="1.5" />
    </svg>
  )
}
