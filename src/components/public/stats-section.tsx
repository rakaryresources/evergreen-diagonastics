"use client"

interface StatItemProps {
  value: string
  label: string
}

function StatItem({ value, label }: StatItemProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-6 md:p-8 group hover:bg-neutral-50/50 rounded-2xl transition-all duration-300">
      <span className="text-4xl md:text-5xl font-extrabold text-neutral-900 tracking-tight group-hover:scale-105 transition-transform duration-300">
        {value}
      </span>
      <span className="text-xs md:text-sm text-neutral-400 font-medium tracking-wide mt-3 group-hover:text-emerald-700 transition-colors">
        {label}
      </span>
    </div>
  )
}

export function StatsSection() {
  const stats = [
    { value: "5M+", label: "Tasks Completed" },
    { value: "97%", label: "Customer Satisfaction" },
    { value: "300+", label: "Active Teams" },
    { value: "200M+", label: "Hours of Project" },
  ]

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y divide-neutral-100 md:divide-y-0 md:divide-x divide-neutral-150">
          {stats.map((stat, idx) => (
            <StatItem key={idx} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}
