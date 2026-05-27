export function DetailRow({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-border/40 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm">{children ?? "—"}</span>
    </div>
  )
}
