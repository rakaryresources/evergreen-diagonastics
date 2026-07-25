"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

type InquiryStatus = "NEW" | "CONTACTED" | "BOOKED" | "CLOSED"

type Inquiry = {
  id: string
  status: InquiryStatus
  createdAt: Date
}

const METRICS = ["enquiries", "new", "booked"] as const
type Metric = (typeof METRICS)[number]

const chartConfig = {
  enquiries: {
    label: "Enquiries",
    color: "var(--chart-2)",
  },
  new: {
    label: "New leads",
    color: "var(--chart-1)",
  },
  booked: {
    label: "Booked",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

function buildChartData(inquiries: Inquiry[]) {
  const byDay = new Map<
    string,
    { enquiries: number; new: number; booked: number }
  >()

  for (const inquiry of inquiries) {
    const d = new Date(inquiry.createdAt)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(d.getDate()).padStart(2, "0")}`
    const entry = byDay.get(key) ?? { enquiries: 0, new: 0, booked: 0 }
    entry.enquiries += 1
    if (inquiry.status === "NEW") entry.new += 1
    if (inquiry.status === "BOOKED") entry.booked += 1
    byDay.set(key, entry)
  }

  return Array.from(byDay.entries())
    .map(([date, values]) => ({ date, ...values }))
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function EnquiriesChart({
  inquiries,
  totals,
}: {
  inquiries: Inquiry[]
  totals: { enquiries: number; new: number; booked: number }
}) {
  const [activeChart, setActiveChart] = React.useState<Metric>("enquiries")
  const chartData = React.useMemo(() => buildChartData(inquiries), [inquiries])

  const total = {
    enquiries: totals.enquiries,
    new: totals.new,
    booked: totals.booked,
  }

  return (
    <Card className="py-0">
      <CardHeader className="flex flex-col items-stretch border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-0">
          <CardTitle>Enquiries</CardTitle>
          <CardDescription>Showing all enquiries on a daily basis</CardDescription>
        </div>
        <div className="flex">
          {METRICS.map((metric) => (
            <button
              key={metric}
              data-active={activeChart === metric}
              className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
              onClick={() => setActiveChart(metric)}
            >
              <span className="text-xs text-muted-foreground">
                {chartConfig[metric].label}
              </span>
              <span className="text-lg leading-none font-bold sm:text-3xl">
                {total[metric].toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              accessibilityLayer
              data={chartData}
              margin={{ left: 12, right: 12 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    className="w-[150px]"
                    nameKey="views"
                    labelFormatter={(value) => {
                      if (value === undefined || value === null) return ""
                      return new Date(String(value)).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    }}
                  />
                }
              />
              <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}