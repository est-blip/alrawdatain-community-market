import { describe, expect, it } from "vitest";
import { breakdown, dailySeries, hourlySeries, kuwaitDayKey, percentChange, summarize, topProducts, type DashboardOrder } from "@/lib/dashboard-stats";

const order = (over: Partial<DashboardOrder>): DashboardOrder => ({
  id: "ORD-1", customer: "عميل", phone: "+96512345678", area: "حولي", total: 5, status: "new",
  itemsCount: 1, createdAt: "2026-12-10T08:00:00Z", paymentMethod: "knet", address: {}, items: [], ...over,
});
const now = new Date("2026-12-10T12:00:00Z"); // 15:00 in Kuwait

describe("dashboard stats", () => {
  it("counts the day in Kuwait time, not UTC", () => {
    expect(kuwaitDayKey("2026-12-09T21:30:00Z")).toBe("2026-12-10");
    expect(kuwaitDayKey("2026-12-09T20:59:00Z")).toBe("2026-12-09");
  });

  it("excludes cancelled orders from revenue but still counts them as orders", () => {
    const summary = summarize([
      order({ id: "a", total: 10, status: "delivered" }),
      order({ id: "b", total: 4, status: "cancelled" }),
      order({ id: "c", total: 2, status: "new" }),
      order({ id: "y", total: 6, createdAt: "2026-12-09T10:00:00Z", status: "delivered" }),
    ], now);
    expect(summary.todayOrders).toBe(3);
    expect(summary.todayRevenue).toBe(12);
    expect(summary.averageOrder).toBe(6);
    expect(summary.pending).toBe(1);
    expect(summary.yesterdayRevenue).toBe(6);
    expect(summary.revenueDelta).toBe(100);
  });

  it("reports no percentage when yesterday had nothing to compare", () => {
    expect(percentChange(3, 0)).toBeNull();
    expect(percentChange(0, 0)).toBe(0);
    expect(percentChange(5, 10)).toBe(-50);
  });

  it("buckets the last 24 hours with Kuwait hour labels", () => {
    const series = hourlySeries([order({ createdAt: "2026-12-10T11:20:00Z", total: 3 }), order({ createdAt: "2026-12-08T11:20:00Z" })], now);
    expect(series).toHaveLength(24);
    expect(series.at(-1)?.label).toBe("15:00");
    expect(series.at(-2)).toMatchObject({ label: "14:00", orders: 1, revenue: 3 });
    expect(series.reduce((sum, p) => sum + p.orders, 0)).toBe(1);
  });

  it("builds a seven-day series ending today", () => {
    const series = dailySeries([order({ createdAt: "2026-12-04T10:00:00Z" }), order({ createdAt: "2026-12-03T10:00:00Z" })], now);
    expect(series.map((p) => p.key)).toEqual(["2026-12-04", "2026-12-05", "2026-12-06", "2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10"]);
    expect(series[0]?.orders).toBe(1);
  });

  it("ranks areas and best-selling products from non-cancelled orders", () => {
    const orders = [
      order({ area: "حولي", items: [{ productId: "p1", nameAr: "مياه", qty: 2, price: 1.5 }] }),
      order({ area: "حولي", items: [{ productId: "p1", nameAr: "مياه", qty: 1, price: 1.5 }] }),
      order({ area: "السالمية", status: "cancelled", items: [{ productId: "p2", nameAr: "كولا", qty: 9, price: 2 }] }),
    ];
    expect(breakdown(orders, (o) => o.area)[0]).toEqual({ key: "حولي", count: 2, revenue: 10 });
    expect(topProducts(orders)).toEqual([{ productId: "p1", nameAr: "مياه", qty: 3, revenue: 4.5 }]);
  });
});
