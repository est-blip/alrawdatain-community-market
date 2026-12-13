import type { OrderStatus } from "@/data/orders";

export type DashboardOrder = {
  id: string;
  customer: string;
  phone: string;
  area: string;
  total: number;
  status: OrderStatus;
  itemsCount: number;
  createdAt: string;
  paymentMethod: "knet" | "cod";
  address: { block?: string; street?: string; house?: string; notes?: string };
  items: Array<{ productId: string; nameAr: string; qty: number; price: number }>;
};

// Kuwait has no daylight saving time: it is always UTC+3.
const KUWAIT_OFFSET_MS = 3 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

const round3 = (n: number) => Math.round(n * 1000) / 1000;
const earns = (order: DashboardOrder) => order.status !== "cancelled";

export function kuwaitDayKey(date: Date | string): string {
  return new Date(new Date(date).getTime() + KUWAIT_OFFSET_MS).toISOString().slice(0, 10);
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return Math.round(((current - previous) / previous) * 100);
}

export function summarize(orders: DashboardOrder[], now = new Date()) {
  const today = kuwaitDayKey(now);
  const yesterday = kuwaitDayKey(new Date(now.getTime() - DAY_MS));
  let todayOrders = 0;
  let todayEarning = 0;
  let todayRevenue = 0;
  let yesterdayOrders = 0;
  let yesterdayRevenue = 0;
  let pending = 0;
  let processing = 0;
  for (const order of orders) {
    const day = kuwaitDayKey(order.createdAt);
    if (day === today) {
      todayOrders += 1;
      if (earns(order)) {
        todayEarning += 1;
        todayRevenue += order.total;
      }
    } else if (day === yesterday) {
      yesterdayOrders += 1;
      if (earns(order)) yesterdayRevenue += order.total;
    }
    if (order.status === "new") pending += 1;
    if (order.status === "processing") processing += 1;
  }
  return {
    todayOrders,
    todayRevenue: round3(todayRevenue),
    yesterdayOrders,
    yesterdayRevenue: round3(yesterdayRevenue),
    pending,
    processing,
    averageOrder: todayEarning ? round3(todayRevenue / todayEarning) : 0,
    ordersDelta: percentChange(todayOrders, yesterdayOrders),
    revenueDelta: percentChange(round3(todayRevenue), round3(yesterdayRevenue)),
  };
}

export type SeriesPoint = { key: string; label: string; orders: number; revenue: number };

export function hourlySeries(orders: DashboardOrder[], now = new Date()): SeriesPoint[] {
  const currentHour = Math.floor(now.getTime() / HOUR_MS);
  const points: SeriesPoint[] = [];
  const index = new Map<number, SeriesPoint>();
  for (let i = 23; i >= 0; i -= 1) {
    const hour = currentHour - i;
    const kuwaitHour = new Date(hour * HOUR_MS + KUWAIT_OFFSET_MS).getUTCHours();
    const point = { key: String(hour), label: `${String(kuwaitHour).padStart(2, "0")}:00`, orders: 0, revenue: 0 };
    points.push(point);
    index.set(hour, point);
  }
  for (const order of orders) {
    const point = index.get(Math.floor(new Date(order.createdAt).getTime() / HOUR_MS));
    if (!point) continue;
    point.orders += 1;
    if (earns(order)) point.revenue = round3(point.revenue + order.total);
  }
  return points;
}

export function dailySeries(orders: DashboardOrder[], now = new Date(), days = 7): SeriesPoint[] {
  const points: SeriesPoint[] = [];
  const index = new Map<string, SeriesPoint>();
  for (let i = days - 1; i >= 0; i -= 1) {
    const key = kuwaitDayKey(new Date(now.getTime() - i * DAY_MS));
    const point = { key, label: key.slice(5).replace("-", "/"), orders: 0, revenue: 0 };
    points.push(point);
    index.set(key, point);
  }
  for (const order of orders) {
    const point = index.get(kuwaitDayKey(order.createdAt));
    if (!point) continue;
    point.orders += 1;
    if (earns(order)) point.revenue = round3(point.revenue + order.total);
  }
  return points;
}

export type BreakdownRow = { key: string; count: number; revenue: number };

export function breakdown(orders: DashboardOrder[], keyOf: (order: DashboardOrder) => string): BreakdownRow[] {
  const rows = new Map<string, BreakdownRow>();
  for (const order of orders) {
    const key = keyOf(order);
    const row = rows.get(key) ?? { key, count: 0, revenue: 0 };
    row.count += 1;
    if (earns(order)) row.revenue = round3(row.revenue + order.total);
    rows.set(key, row);
  }
  return [...rows.values()].sort((a, b) => b.count - a.count || b.revenue - a.revenue);
}

export function topProducts(orders: DashboardOrder[], limit = 5) {
  const rows = new Map<string, { productId: string; nameAr: string; qty: number; revenue: number }>();
  for (const order of orders) {
    if (!earns(order)) continue;
    for (const item of order.items) {
      const row = rows.get(item.productId) ?? { productId: item.productId, nameAr: item.nameAr, qty: 0, revenue: 0 };
      row.qty += item.qty;
      row.revenue = round3(row.revenue + item.qty * item.price);
      rows.set(item.productId, row);
    }
  }
  return [...rows.values()].sort((a, b) => b.qty - a.qty).slice(0, limit);
}
