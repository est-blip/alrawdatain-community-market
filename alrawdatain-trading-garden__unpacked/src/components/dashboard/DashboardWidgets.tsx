import type { ReactNode } from "react";
import { ArrowDownLeft, ArrowUpLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LiveStatus } from "@/hooks/useLiveOrders";

export function LiveBadge({ status }: { status: LiveStatus }) {
  const label = status === "live" ? "مباشر" : status === "connecting" ? "جارٍ الاتصال" : "انقطع الاتصال";
  return (
    <span role="status" className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1", status === "live" ? "bg-live/15 text-live ring-live/40" : status === "connecting" ? "bg-primary-foreground/10 text-primary-foreground/80 ring-primary-foreground/20" : "bg-destructive/20 text-primary-foreground ring-destructive/40")}>
      <span className="relative flex size-2">
        {status === "live" && <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-75 motion-reduce:animate-none" />}
        <span className={cn("relative inline-flex size-2 rounded-full", status === "live" ? "bg-live" : status === "connecting" ? "bg-primary-foreground/60" : "bg-destructive")} />
      </span>
      {label}
    </span>
  );
}

export function Panel({ title, action, children, className }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("min-w-0 rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-5", className)}>
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h2 className="truncate text-sm font-semibold text-card-foreground">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

export function KpiCard({ label, value, hint, delta, icon, accent }: { label: string; value: string; hint: string; delta?: number | null; icon: ReactNode; accent?: boolean }) {
  return (
    <div className={cn("relative min-w-0 overflow-hidden rounded-2xl border p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5", accent ? "border-transparent bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground")}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <p className={cn("truncate text-xs font-medium", accent ? "text-primary-foreground/70" : "text-muted-foreground")}>{label}</p>
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", accent ? "bg-primary-foreground/10 text-primary-foreground" : "bg-accent text-primary")}>{icon}</span>
      </div>
      <p className="mt-2 truncate text-2xl font-bold tabular-nums sm:text-[28px]" dir="ltr" style={{ textAlign: "end" }}>{value}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
        {delta !== undefined && (
          delta === null ? <span className={cn("rounded-full px-2 py-0.5", accent ? "bg-primary-foreground/10" : "bg-muted text-muted-foreground")}>جديد اليوم</span> : (
            <span className={cn("inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-medium tabular-nums", delta >= 0 ? "bg-live/15 text-live" : "bg-destructive/10 text-destructive")} dir="ltr">
              {delta >= 0 ? <ArrowUpLeft size={12} /> : <ArrowDownLeft size={12} />}{Math.abs(delta)}%
            </span>
          )
        )}
        <span className={accent ? "text-primary-foreground/70" : "text-muted-foreground"}>{hint}</span>
      </div>
    </div>
  );
}

export function BarList({ rows, format, empty }: { rows: Array<{ key: string; label: string; value: number; sub?: string }>; format: (n: number) => string; empty: string }) {
  const max = Math.max(1, ...rows.map((row) => row.value));
  if (rows.length === 0) return <p className="py-6 text-center text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.key} className="min-w-0">
          <div className="mb-1 grid grid-cols-[minmax(0,1fr)_auto] gap-3 text-sm">
            <span className="truncate text-card-foreground">{row.label}</span>
            <span className="tabular-nums text-muted-foreground">{format(row.value)}{row.sub && <span className="ms-1 text-xs">{row.sub}</span>}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-linear-to-l from-teal to-primary transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${Math.max(4, (row.value / max) * 100)}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
