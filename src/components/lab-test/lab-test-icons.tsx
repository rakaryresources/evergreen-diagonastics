import * as React from "react"

export interface LabTestIconProps extends React.ComponentProps<"svg"> {
  category: string
  size?: number | string
}

export function LabTestIcon({ category, size = 20, ...props }: LabTestIconProps) {
  const normCat = category.trim().toLowerCase()

  if (normCat.includes("blood")) {
    // Blood Tests: Blood drop with pulsating outer rings
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        <path 
          d="M12 2L4.5 12a8 8 0 1 0 15 0L12 2Z" 
          className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
        />
        <path 
          d="M12 18.5a4.5 4.5 0 0 0 4.5-4.5c0-2-4.5-5.5-4.5-5.5S7.5 12 7.5 14a4.5 4.5 0 0 0 4.5 4.5Z" 
          fill="currentColor" 
          fillOpacity="0.15"
          className="text-[#0078a3] transition-all duration-500 origin-[12px_14px] group-hover:scale-125 group-hover:fill-opacity-30" 
        />
        {/* Pulsating ripple ring */}
        <circle 
          cx="12" 
          cy="14" 
          r="8" 
          stroke="#0078a3" 
          strokeWidth="1" 
          strokeDasharray="3 3"
          className="opacity-0 origin-[12px_14px] group-hover:opacity-60 group-hover:animate-ping"
        />
      </svg>
    )
  }

  if (normCat.includes("diabetes")) {
    // Diabetes: Glucose test strip + droplet
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Test Strip */}
        <rect 
          x="6" 
          y="3" 
          width="12" 
          height="18" 
          rx="2" 
          className="transition-colors duration-300 group-hover:stroke-[#c49a3c]"
        />
        {/* Strip lines */}
        <path d="M9 7h6M9 11h6" strokeWidth="1.5" className="opacity-80 group-hover:stroke-[#c49a3c]" />
        {/* Blood droplet on strip */}
        <path 
          d="M12 14c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5S13.5 14 12 14Z" 
          fill="currentColor" 
          fillOpacity="0.2"
          className="text-red-500 transition-all duration-300 origin-[12px_16.5px] group-hover:scale-115 group-hover:text-red-600"
        />
      </svg>
    )
  }

  if (normCat.includes("thyroid")) {
    // Thyroid: Butterfly shape gland pulsing
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        <path 
          d="M12 7c-1.5-2.5-5.5-3-8 0-2.5 3-1 8 2.5 9 1 .3 2.5-1 3.5-3.5 1 2.5 2.5 3.8 3.5 3.5 3.5-1 5-6 2.5-9-2.5-3-6.5-2.5-8 0Z" 
          className="transition-colors duration-300 group-hover:stroke-[#6b8fa3]"
        />
        {/* Inner lobes */}
        <path 
          d="M7 10c-1.5.5-2.5 1.5-2 3.5s2 2 3 .5M17 10c1.5.5 2.5 1.5 2 3.5s-2 2-3 .5" 
          strokeWidth="1.5"
          className="opacity-70 group-hover:stroke-[#6b8fa3]"
        />
        {/* Central isthmus */}
        <circle 
          cx="12" 
          cy="11" 
          r="1.5" 
          fill="currentColor"
          className="text-[#6b8fa3] transition-all duration-300 group-hover:scale-150 origin-[12px_11px]" 
        />
      </svg>
    )
  }

  if (normCat.includes("liver")) {
    // Liver: Stylized organic liver lobe + vital spark
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Liver shape outline */}
        <path 
          d="M12 4C7 4 3 6.5 3 11c0 3.5 2.5 6 6 7s6 2 9 0 3.5-3 3.5-6.5S17 4 12 4Z" 
          className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
        />
        {/* Lobe division line */}
        <path 
          d="M12 4c.5 3 1.5 6-.5 8.5" 
          strokeWidth="1.5" 
          strokeDasharray="2 2"
          className="opacity-60"
        />
        {/* Health spark */}
        <path 
          d="M15.5 8.5l1.5 1.5-1.5 1.5M18.5 10H17" 
          strokeWidth="1.5"
          className="text-[#0078a3] opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse"
        />
      </svg>
    )
  }

  if (normCat.includes("kidney")) {
    // Kidney: Pair of kidneys filtering
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Left Kidney */}
        <path 
          d="M9.5 4.5C8 5.5 7 7.5 7 10c0 4.5 3 6.5 3.5 9.5.5-3 3.5-5 3.5-9.5 0-2.5-1-4.5-2.5-5.5Z" 
          className="transition-all duration-300 group-hover:stroke-[#c49a3c] group-hover:fill-[#c49a3c]/5"
        />
        {/* Right Kidney */}
        <path 
          d="M14.5 4.5c1.5 1 2.5 3 2.5 5.5 0 4.5-3 6.5-3.5 9.5-.5-3-3.5-5-3.5-9.5 0-2.5 1-4.5 2.5-5.5Z" 
          className="transition-all duration-300 group-hover:stroke-[#c49a3c] group-hover:fill-[#c49a3c]/5"
        />
        {/* Filtering flow lines */}
        <path 
          d="M12 3v2.5M12 18v3" 
          strokeWidth="1.5" 
          className="opacity-70 group-hover:stroke-[#c49a3c]"
        />
      </svg>
    )
  }

  if (normCat.includes("lipid") || normCat.includes("cholesterol")) {
    // Lipid Profile: Heart with rotating lipids (dots) around it
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        <path 
          d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" 
          className="transition-colors duration-300 group-hover:stroke-[#6b8fa3]"
        />
        {/* Lipids / Orbits */}
        <circle 
          cx="12" 
          cy="10" 
          r="6" 
          stroke="#6b8fa3" 
          strokeWidth="1.2" 
          strokeDasharray="4 6"
          className="origin-[12px_10px] group-hover:animate-[spin_4s_linear_infinite]"
        />
      </svg>
    )
  }

  if (normCat.includes("vitamins")) {
    // Vitamins: Capsule pill splitting or emitting sparks
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Tilted Capsule */}
        <g className="origin-center transition-transform duration-500 group-hover:rotate-12">
          <rect 
            x="4.7" 
            y="11.7" 
            width="6" 
            height="13" 
            rx="3" 
            transform="rotate(-45 4.7 11.7)"
            className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
          />
          {/* Half fill */}
          <path 
            d="M8.2 8.2l7.6 7.6" 
            className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
          />
        </g>
        {/* Sparkles */}
        <path d="M19 6h.01M16 10h.01M20 12h.01" strokeWidth="2.5" className="text-[#0078a3] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </svg>
    )
  }

  if (normCat.includes("hormones")) {
    // Hormones: Cell with receptors and docking hormone messengers
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Center Cell */}
        <circle 
          cx="12" 
          cy="12" 
          r="5" 
          className="transition-all duration-300 group-hover:stroke-[#c49a3c] group-hover:fill-[#c49a3c]/10"
        />
        {/* Receptors */}
        <path d="M12 2v5M12 17v5M2 12h5M17 12h5" strokeWidth="1.5" className="opacity-70 group-hover:stroke-[#c49a3c]" />
        {/* Docking ligands */}
        <circle cx="12" cy="2" r="1.2" fill="currentColor" className="text-[#c49a3c] transition-transform duration-500 group-hover:translate-y-2" />
        <circle cx="12" cy="22" r="1.2" fill="currentColor" className="text-[#c49a3c] transition-transform duration-500 group-hover:-translate-y-2" />
        <circle cx="2" cy="12" r="1.2" fill="currentColor" className="text-[#c49a3c] transition-transform duration-500 group-hover:translate-x-2" />
        <circle cx="22" cy="12" r="1.2" fill="currentColor" className="text-[#c49a3c] transition-transform duration-500 group-hover:-translate-x-2" />
      </svg>
    )
  }

  if (normCat.includes("infection")) {
    // Infection Tests: Immune shield blocking pathogen spikes
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Shield */}
        <path 
          d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" 
          className="transition-all duration-300 group-hover:stroke-[#6b8fa3] group-hover:fill-[#6b8fa3]/5"
        />
        {/* Paths bouncing off */}
        <path 
          d="M20 7.5c-2 0-3 1.5-2.5 3M4 7.5c2 0 3 1.5 2.5 3" 
          strokeWidth="1.5" 
          className="text-[#6b8fa3] opacity-0 group-hover:opacity-100 transition-all duration-300"
        />
      </svg>
    )
  }

  if (normCat.includes("package") || normCat.includes("health packages")) {
    // Health Packages: Detailed medical report/checklist with ticks drawing
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-300 group-hover:scale-110"
        {...props}
      >
        {/* Clipboard outline */}
        <rect 
          x="5" 
          y="4" 
          width="14" 
          height="16" 
          rx="2" 
          className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
        />
        {/* Top binder clip */}
        <path d="M9 4V3h6v1" className="group-hover:stroke-[#0078a3]" />
        {/* Check items */}
        <path d="M9 9h5M9 13h5M9 17h3" strokeWidth="1.5" className="opacity-70" />
        {/* Checkmark ticks that draw/pulse on hover */}
        <path 
          d="M16 8.5l-1.5 1.5M16 13.5l-1.5 1.5" 
          strokeWidth="1.5" 
          className="text-[#0078a3] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      </svg>
    )
  }

  // Default / All: Flask Conical with bubbling chemical droplets
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="transition-transform duration-300 group-hover:scale-110"
      {...props}
    >
      <path 
        d="M6 3h12M12 3v11M9 3v1M15 3v1M5.5 21h13l-5-10.5V6H10.5v4.5L5.5 21Z" 
        className="transition-colors duration-300 group-hover:stroke-[#0078a3]"
      />
      {/* Bubbling liquid line */}
      <path 
        d="M8.5 15.5c1.5-.5 2.5.5 4 0s2-.5 3 0" 
        strokeWidth="1.5"
        className="text-[#0078a3] group-hover:stroke-[#0078a3]/70 transition-colors duration-300"
      />
      {/* Small bubbles floating up */}
      <circle cx="11.5" cy="11.5" r="0.8" fill="currentColor" className="text-[#0078a3] opacity-0 group-hover:opacity-100 transition-transform duration-500 group-hover:-translate-y-2 origin-center" />
      <circle cx="13" cy="13.5" r="0.6" fill="currentColor" className="text-[#0078a3] opacity-0 group-hover:opacity-100 transition-transform duration-500 group-hover:-translate-y-3 origin-center" />
    </svg>
  )
}
