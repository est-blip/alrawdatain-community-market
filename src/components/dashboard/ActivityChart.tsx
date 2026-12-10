import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dailySeries, hourlySeries, type DashboardOrder } from "@/lib/dashboard-stats";
import { Panel } from "./DashboardWidgets";

const config = {
  revenue: { label: "المبيعات (د.ك)", color: "var(--teal)" },
  orders: { label: "الطلبات", color: "var(--primary)" },
} satisfies ChartConfig;

export function ActivityChart({ orders, now }: { orders: DashboardOrder[]; now: Date }) {
  const [range, setRange] = useState<"24h" | "7d">("24h");
  const data = useMemo(() => (range === "24h" ? hourlySeries(orders, now) : dailySeries(orders, now)), [orders, now, range]);
  return (
    <Panel
      title="نشاط المبيعات"
      action={
        <Tabs value={range} onValueChange={(v) => setRange(v === "7d" ? "7d" : "24h")}>
          <TabsList className="h-8">
            <TabsTrigger value="24h" className="px-3 text-xs">آخر 24 ساعة</TabsTrigger>
            <TabsTrigger value="7d" className="px-3 text-xs">آخر 7 أيام</TabsTrigger>
          </TabsList>
        </Tabs>
      }
    >
      <ChartContainer config={config} className="aspect-auto h-[260px] w-full" dir="ltr">
        <AreaChart data={data} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="fill-revenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.35} />
              <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="fill-orders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-orders)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-orders)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" />
          <XAxis dataKey="label" tickLine={false} axisLine={false} interval={range === "24h" ? 3 : 0} tickMargin={8} />
          <YAxis yAxisId="revenue" orientation="left" tickLine={false} axisLine={false} width={44} />
          <YAxis yAxisId="orders" orientation="right" tickLine={false} axisLine={false} width={28} allowDecimals={false} />
          <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
          <Area yAxisId="revenue" dataKey="revenue" type="monotone" stroke="var(--color-revenue)" strokeWidth={2} fill="url(#fill-revenue)" />
          <Area yAxisId="orders" dataKey="orders" type="monotone" stroke="var(--color-orders)" strokeWidth={2} fill="url(#fill-orders)" />
        </AreaChart>
      </ChartContainer>
    </Panel>
  );
}
