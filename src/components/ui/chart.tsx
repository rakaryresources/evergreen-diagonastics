"use client"

import * as React from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Line,
  LineChart,
  Pie,
  PieChart,
  Tooltip as RechartsTooltip,
} from "recharts"

import { cn } from "@/lib/utils"

export type ChartConfig = Record<
  string,
  {
    label: React.ReactNode
    icon?: React.ComponentType<{ className?: string }>
    color?: string
  }
>

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  return React.useContext(ChartContext) ?? { config: {} as ChartConfig }
}

function ChartContainer({
  id,
  className,
  children,
  config,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ReactElement
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        className={cn(
          "flex aspect-video justify-center text-xs",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line]:stroke-border/90 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-border/10 [&_.recharts-dot[fill='#fff']]:stroke-transparent [&_.recharts-layer]:outline-none [&_.recharts-sector]:outline-none [&_.recharts-surface]:outline-none",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        {children}
      </div>
    </ChartContext.Provider>
  )
}

function ChartStyle({ id, config }: { id: string; config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(
    (entry) => Boolean(entry[1]?.color)
  )

  if (!colorConfig.length) {
    return null
  }

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: colorConfig
          .map(
            ([key, val]) => `
            [data-chart="${id}"] {
              --color-${key}: ${val!.color};
            }
          `
          )
          .join("\n"),
      }}
    />
  )
}

function ChartTooltip(props: React.ComponentProps<typeof RechartsTooltip>) {
  return <RechartsTooltip {...props} />
}

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  {
    active?: boolean
    payload?: Array<{
      name?: string
      value?: number
      color?: string
      dataKey?: string
      payload?: Record<string, unknown>
    }>
    className?: string
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    labelKey?: string
    nameKey?: string
    labelFormatter?: (label: unknown, payload: unknown[]) => React.ReactNode
  }
>(
  (
    {
      active,
      payload,
      className,
      hideLabel = false,
      hideIndicator = false,
      indicator = "dot",
      labelKey,
      nameKey,
      labelFormatter,
    },
    ref
  ) => {
    const { config } = useChart()

    if (!active || !payload?.length) {
      return null
    }

    let label: React.ReactNode = null
    if (!hideLabel) {
      const labelValue = labelKey
        ? config[labelKey]?.label || labelKey
        : (payload[0].payload as Record<string, unknown>)?.[nameKey as string]
      label = (
        <div className="grid gap-1">
          {labelFormatter
            ? labelFormatter(payload[0].payload, payload)
            : (
                <div data-label={labelKey} className="text-muted-foreground">
                  {labelValue as React.ReactNode}
                </div>
              )}
        </div>
      )
    }

    return (
      <div
        ref={ref}
        className={cn(
          "grid min-w-[8rem] gap-1.5 rounded-md border bg-background px-2.5 py-1.5 text-xs shadow-xl",
          className
        )}
      >
        {label}
        <div className="grid gap-1.5">
          {payload.map((item, i) => {
            const key = `${item.dataKey || item.name || nameKey}` as keyof typeof config
            const itemConfig = config[key]
            const indicatorStyle = itemConfig?.color
              ? ({
                  "--color-indicator": itemConfig.color,
                } as React.CSSProperties)
              : ({} as React.CSSProperties)
            const icon = itemConfig?.icon ? (
              <itemConfig.icon className="size-2.5" />
            ) : (
              <div className="size-2 rounded-sm" />
            )

            return (
              <div
                key={i}
                data-view-item={key}
                style={indicatorStyle}
                className="flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-1.5">
                  {!hideIndicator && icon}
                  <span className="text-muted-foreground">
                    {itemConfig?.label || item.name}
                  </span>
                </div>
                <div className="font-mono text-foreground">
                  {item.value?.toLocaleString()}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }
)

ChartTooltipContent.displayName = "ChartTooltipContent"

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartStyle,
}